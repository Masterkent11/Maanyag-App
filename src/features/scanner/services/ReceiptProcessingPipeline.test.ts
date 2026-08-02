import { describe, it, expect, vi } from 'vitest';
import { ReceiptProcessingPipeline } from './ReceiptProcessingPipeline';
import { IOCREngine } from '../../../infrastructure/ocr/IOCREngine';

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

class MockOCREngine implements IOCREngine {
  readonly name = 'MockOCR';
  constructor(private text: string) {}
  async extractText(): Promise<string> {
    return this.text;
  }
}

describe('ReceiptProcessingPipeline Unit Tests', () => {
  it('processes receipt photo using injected IOCREngine', async () => {
    const mockText = 'FIBECO ELECTRIC BILL\nTOTAL AMOUNT DUE: P 1,840.00\nREF NO: 88472910\nDUE DATE: 2026-08-15';
    const pipeline = new ReceiptProcessingPipeline(new MockOCREngine(mockText));
    const result = await pipeline.processReceiptPhoto('file://raw.jpg');

    expect(result).toBeDefined();
    expect(result.webpUri).toBe('file://opt.webp');
    expect(result.parsed.merchant).toBe('FIBECO');
    expect(result.parsed.amount).toBe(1840.0);
    expect(result.fingerprint).toBeDefined();
    expect(result.isDuplicate).toBe(false);
  });

  it('falls through gracefully to manual parsed data when OCR returns empty text', async () => {
    const pipeline = new ReceiptProcessingPipeline(new MockOCREngine(''));
    const result = await pipeline.processReceiptPhoto('file://blank.jpg');

    expect(result).toBeDefined();
    expect(result.parsed.parsedVia).toBe('MANUAL');
    expect(result.parsed.merchant).toBeNull();
    expect(result.parsed.amount).toBeNull();
  });
});
