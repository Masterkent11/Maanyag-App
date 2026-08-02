import { describe, it, expect, vi } from 'vitest';
import { ReceiptProcessingPipeline } from './ReceiptProcessingPipeline';

vi.mock('./ImageOptimizer', () => ({
  ImageOptimizer: {
    optimizeForOCR: vi.fn().mockResolvedValue({ uri: 'file://opt.jpg' }),
    compressToWebP: vi.fn().mockResolvedValue('file://opt.webp'),
  },
}));

vi.mock('../../receipts/repositories/SQLiteReceiptRepository', () => ({
  SQLiteReceiptRepository: vi.fn().mockImplementation(() => ({
    getByFingerprint: vi.fn().mockResolvedValue(null),
  })),
}));

describe('ReceiptProcessingPipeline Unit Tests', () => {
  const pipeline = new ReceiptProcessingPipeline();

  it('processes receipt photo and produces WebP, OCR, and fingerprint', async () => {
    const ocrText = 'FIBECO ELECTRIC BILL\nTOTAL AMOUNT DUE: P 1,840.00\nREF NO: 88472910\nDUE DATE: 2026-08-15';
    const result = await pipeline.processReceiptPhoto('file://raw.jpg', ocrText);

    expect(result).toBeDefined();
    expect(result.webpUri).toBe('file://opt.webp');
    expect(result.parsed.merchant).toBe('FIBECO');
    expect(result.parsed.amount).toBe(1840.0);
    expect(result.fingerprint).toBeDefined();
    expect(result.isDuplicate).toBe(false);
  });
});
