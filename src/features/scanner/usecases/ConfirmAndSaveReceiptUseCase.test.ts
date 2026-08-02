import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('expo-sqlite', () => ({}));
vi.mock('expo-notifications', () => ({}));

vi.mock('../../receipts/repositories/ReceiptRepositoryFactory');
vi.mock('../../expenses/repositories/ExpenseRepositoryFactory');
vi.mock('../../../core/notifications/NotificationService', () => ({
  NotificationService: {
    scheduleBillReminders: vi.fn().mockResolvedValue(undefined),
  },
}));
vi.mock('../../../core/sync/SyncQueue');
vi.mock('../../../infrastructure/sqlite/database');
vi.mock('../../../core/logger', () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

import { ConfirmAndSaveReceiptUseCase, DuplicateReceiptError } from './ConfirmAndSaveReceiptUseCase';
import { ReceiptRepositoryFactory } from '../../receipts/repositories/ReceiptRepositoryFactory';
import { ExpenseRepositoryFactory } from '../../expenses/repositories/ExpenseRepositoryFactory';
import { NotificationService } from '../../../core/notifications/NotificationService';
import { SyncQueue } from '../../../core/sync/SyncQueue';
import { getDatabase } from '../../../infrastructure/sqlite/database';
import { ScanReviewData } from '../store/scanner.store';

describe('ConfirmAndSaveReceiptUseCase Unit Tests', () => {
  const mockReceiptRepo = {
    create: vi.fn(),
  };
  const mockExpenseRepo = {
    create: vi.fn(),
  };

  const mockDb = {
    withTransactionAsync: vi.fn(async (cb: () => Promise<void>) => {
      await cb();
    }),
  };

  const dummyReviewData: ScanReviewData = {
    optimizedUri: 'file://opt.jpg',
    webpUri: 'file://opt.webp',
    pdfPath: 'file://receipt.pdf',
    ocrText: 'FIBECO 1840',
    parsed: {
      merchant: 'FIBECO',
      amount: 1840,
      date: '2026-08-03',
      dueDate: '2026-08-15',
      referenceNumber: '88472910',
      accountNumber: null,
      category: 'Electricity',
      confidence: 95,
      parsedVia: 'TEMPLATE_REGEX',
    },
    fingerprint: 'sha256_hash_123',
    isDuplicate: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(ReceiptRepositoryFactory.getRepository).mockReturnValue(mockReceiptRepo as any);
    vi.mocked(ExpenseRepositoryFactory.getRepository).mockReturnValue(mockExpenseRepo as any);
    vi.mocked(getDatabase).mockResolvedValue(mockDb as any);
  });

  it('saves receipt, expense, and sync queue items in transaction when executed', async () => {
    mockReceiptRepo.create.mockResolvedValue({});
    mockExpenseRepo.create.mockResolvedValue({});

    await ConfirmAndSaveReceiptUseCase.execute({
      userId: 'usr_1',
      reviewData: dummyReviewData,
      merchant: 'FIBECO',
      amount: 1840,
      dueDate: '2026-08-15',
      category: 'Electricity',
    });

    expect(mockDb.withTransactionAsync).toHaveBeenCalled();
    expect(mockReceiptRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        merchant: 'FIBECO',
        amount: 1840,
        pdfPath: 'file://receipt.pdf',
      })
    );
    expect(mockExpenseRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'FIBECO',
        amount: 1840,
      })
    );
    expect(SyncQueue.enqueue).toHaveBeenCalled();
    expect(NotificationService.scheduleBillReminders).toHaveBeenCalledWith('FIBECO', 1840, '2026-08-15');
  });

  it('throws DuplicateReceiptError when isDuplicate is true and allowDuplicate is false', async () => {
    const duplicateReviewData = { ...dummyReviewData, isDuplicate: true };

    await expect(
      ConfirmAndSaveReceiptUseCase.execute({
        userId: 'usr_1',
        reviewData: duplicateReviewData,
        merchant: 'FIBECO',
        amount: 1840,
        category: 'Electricity',
        allowDuplicate: false,
      })
    ).rejects.toThrow(DuplicateReceiptError);

    expect(mockDb.withTransactionAsync).not.toHaveBeenCalled();
  });

  it('saves duplicate receipt when allowDuplicate is explicitly true', async () => {
    const duplicateReviewData = { ...dummyReviewData, isDuplicate: true };
    mockReceiptRepo.create.mockResolvedValue({});
    mockExpenseRepo.create.mockResolvedValue({});

    await ConfirmAndSaveReceiptUseCase.execute({
      userId: 'usr_1',
      reviewData: duplicateReviewData,
      merchant: 'FIBECO',
      amount: 1840,
      category: 'Electricity',
      allowDuplicate: true,
    });

    expect(mockDb.withTransactionAsync).toHaveBeenCalled();
    expect(mockReceiptRepo.create).toHaveBeenCalled();
  });

  it('does not schedule notifications if dueDate is absent', async () => {
    mockReceiptRepo.create.mockResolvedValue({});
    mockExpenseRepo.create.mockResolvedValue({});

    await ConfirmAndSaveReceiptUseCase.execute({
      userId: 'usr_1',
      reviewData: dummyReviewData,
      merchant: 'FIBECO',
      amount: 1840,
      category: 'Electricity',
    });

    expect(NotificationService.scheduleBillReminders).not.toHaveBeenCalled();
  });

  it('does not enqueue PDF sync item when pdfPath is null', async () => {
    const noPdfReviewData = { ...dummyReviewData, pdfPath: null };
    mockReceiptRepo.create.mockResolvedValue({});
    mockExpenseRepo.create.mockResolvedValue({});

    await ConfirmAndSaveReceiptUseCase.execute({
      userId: 'usr_1',
      reviewData: noPdfReviewData,
      merchant: 'FIBECO',
      amount: 1840,
      category: 'Electricity',
      pdfPath: null,
    });

    expect(SyncQueue.enqueue).toHaveBeenCalledWith('receipt', expect.stringContaining('_img'), 'UPDATE', expect.anything());
    expect(SyncQueue.enqueue).not.toHaveBeenCalledWith('receipt', expect.stringContaining('_pdf'), 'UPDATE', expect.anything());
  });

  it('rolls back transaction if expense creation throws an error', async () => {
    mockReceiptRepo.create.mockResolvedValue({});
    mockExpenseRepo.create.mockRejectedValue(new Error('SQLite Constraint Error'));

    mockDb.withTransactionAsync.mockImplementationOnce(async (cb: () => Promise<void>) => {
      await cb();
    });

    await expect(
      ConfirmAndSaveReceiptUseCase.execute({
        userId: 'usr_1',
        reviewData: dummyReviewData,
        merchant: 'FIBECO',
        amount: 1840,
        category: 'Electricity',
      })
    ).rejects.toThrow('SQLite Constraint Error');

    expect(NotificationService.scheduleBillReminders).not.toHaveBeenCalled();
  });
});
