import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SQLiteReceiptRepository } from './SQLiteReceiptRepository';

const mockGetAllAsync = vi.fn();
const mockGetFirstAsync = vi.fn();
const mockRunAsync = vi.fn();

vi.mock('../../../infrastructure/sqlite/database', () => ({
  getDatabase: vi.fn().mockResolvedValue({
    getAllAsync: (...args: any[]) => mockGetAllAsync(...args),
    getFirstAsync: (...args: any[]) => mockGetFirstAsync(...args),
    runAsync: (...args: any[]) => mockRunAsync(...args),
  }),
}));

vi.mock('../../../core/sync/SyncQueue', () => ({
  SyncQueue: {
    enqueue: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('SQLiteReceiptRepository Unit Tests', () => {
  const repo = new SQLiteReceiptRepository();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getByFingerprint finds matching receipt', async () => {
    mockGetFirstAsync.mockResolvedValueOnce({
      id: 'rcpt_fp_1',
      user_id: 'usr_1',
      original_image_path: 'file://orig.jpg',
      webp_image_path: 'file://webp.webp',
      cloudinary_url: 'https://res.cloudinary.com/maanyag/image/upload/v1/receipt.jpg',
      cloudinary_public_id: 'receipt_123',
      raw_ocr_text: 'FIBECO P 1,840.00',
      parsed_json: JSON.stringify({ merchant: 'FIBECO', amount: 1840.0 }),
      merchant: 'FIBECO',
      amount: 1840.0,
      fingerprint: 'fp_sha256_unique',
      confidence_score: 0.95,
      sync_status: 'SYNCED',
      created_at: '2026-08-01T00:00:00Z',
      updated_at: '2026-08-01T00:00:00Z',
    });

    const found = await repo.getByFingerprint('fp_sha256_unique');
    expect(found).not.toBeNull();
    expect(found?.merchant).toBe('FIBECO');
    expect(found?.fingerprint).toBe('fp_sha256_unique');
  });

  it('create inserts receipt record and enqueues sync', async () => {
    mockRunAsync.mockResolvedValue({ changes: 1 });

    const created = await repo.create({
      id: 'rcpt_new',
      userId: 'usr_1',
      originalImagePath: 'file://orig.jpg',
      webpImagePath: 'file://webp.webp',
      rawOcrText: 'PLDT Home Fiber',
      parsedJson: null,
      merchant: 'PLDT',
      amount: 1699.0,
      date: '2026-08-01',
      dueDate: '2026-08-20',
      referenceNumber: 'REF123',
      fingerprint: 'fp_pldt',
      confidenceScore: 0.95,
    });

    expect(created.id).toBe('rcpt_new');
    expect(mockRunAsync).toHaveBeenCalled();
  });
});
