import { getDatabase } from '../../../infrastructure/sqlite/database';
import { ReceiptRepositoryFactory } from '../../receipts/repositories/ReceiptRepositoryFactory';
import { ExpenseRepositoryFactory } from '../../expenses/repositories/ExpenseRepositoryFactory';
import { NotificationService } from '../../../core/notifications/NotificationService';
import { SyncQueue } from '../../../core/sync/SyncQueue';
import { ScanReviewData } from '../store/scanner.store';
import { logger } from '../../../core/logger';

export interface ConfirmSaveReceiptDTO {
  userId: string;
  reviewData: ScanReviewData;
  merchant: string;
  amount: number;
  referenceNumber?: string;
  dueDate?: string;
  category: string;
  pdfPath?: string | null;
  allowDuplicate?: boolean;
}

export class DuplicateReceiptError extends Error {
  constructor(message = 'Duplicate receipt detected. Confirm to save anyway.') {
    super(message);
    this.name = 'DuplicateReceiptError';
  }
}

export class ConfirmAndSaveReceiptUseCase {
  static async execute(dto: ConfirmSaveReceiptDTO): Promise<void> {
    if (dto.reviewData.isDuplicate && !dto.allowDuplicate) {
      logger.warn('Blocked attempt to save duplicate receipt without explicit allowDuplicate flag');
      throw new DuplicateReceiptError();
    }

    const receiptRepo = ReceiptRepositoryFactory.getRepository();
    const expenseRepo = ExpenseRepositoryFactory.getRepository();
    const db = await getDatabase();

    const timestamp = Date.now();
    const receiptId = 'rcpt_' + timestamp;
    const expenseId = 'exp_' + timestamp;
    const todayStr = new Date().toISOString().split('T')[0];

    const pdfPathToSave = dto.pdfPath ?? dto.reviewData.pdfPath ?? null;

    logger.info('Starting transactional local save for receipt and expense', { receiptId, expenseId });

    // Execute SQLite writes transactionally
    await (db as any).withTransactionAsync(async () => {
      // 1. Save Receipt to local SQLite
      await receiptRepo.create({
        id: receiptId,
        userId: dto.userId,
        originalImagePath: dto.reviewData.optimizedUri,
        webpImagePath: dto.reviewData.webpUri,
        cloudinaryUrl: dto.reviewData.cloudinaryUrl || null,
        cloudinaryPublicId: dto.reviewData.cloudinaryPublicId || null,
        pdfPath: pdfPathToSave,
        pdfCloudinaryUrl: null,
        rawOcrText: dto.reviewData.ocrText,
        parsedJson: {
          merchant: dto.merchant,
          amount: dto.amount,
          date: todayStr,
          dueDate: dto.dueDate || null,
          referenceNumber: dto.referenceNumber || null,
          accountNumber: null,
          category: dto.category,
          confidence: dto.reviewData.parsed.confidence,
          parsedVia: dto.reviewData.parsed.parsedVia,
        },
        merchant: dto.merchant,
        amount: dto.amount,
        date: todayStr,
        dueDate: dto.dueDate || null,
        referenceNumber: dto.referenceNumber || null,
        fingerprint: dto.reviewData.fingerprint,
        confidenceScore: dto.reviewData.parsed.confidence,
      });

      // 2. Create Expense
      await expenseRepo.create({
        id: expenseId,
        userId: dto.userId,
        receiptId,
        title: dto.merchant || 'Scanned Receipt',
        amount: dto.amount,
        category: dto.category as any,
        date: todayStr,
        isUtility: true,
      });

      // 3. Enqueue Image Upload work item
      if (dto.reviewData.webpUri) {
        await SyncQueue.enqueue('receipt', `${receiptId}_img`, 'UPDATE', {
          receiptId,
          webpUri: dto.reviewData.webpUri,
          cloudFolder: 'receipts',
        });
      }

      // 4. Enqueue PDF Upload work item (if pdfPath exists)
      if (pdfPathToSave) {
        await SyncQueue.enqueue('receipt', `${receiptId}_pdf`, 'UPDATE', {
          receiptId,
          pdfPath: pdfPathToSave,
          cloudFolder: 'receipts/pdfs',
        });
      }
    });

    logger.info('Transaction committed cleanly for receipt and expense', { receiptId, expenseId });

    // 5. Schedule Reminders (Side effect OUTSIDE transaction)
    if (dto.dueDate) {
      await NotificationService.scheduleBillReminders(dto.merchant, dto.amount, dto.dueDate);
    }
  }
}
