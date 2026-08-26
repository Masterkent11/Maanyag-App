import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ReceiptPDFGenerator } from './ReceiptPDFGenerator';
import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system';

vi.mock('expo-print', () => ({
  printToFileAsync: vi.fn(),
}));

vi.mock('expo-file-system', () => ({
  documentDirectory: 'file:///data/user/0/com.maanyag.app/files/',
  getInfoAsync: vi.fn(),
  makeDirectoryAsync: vi.fn(),
  moveAsync: vi.fn(),
}));

vi.mock('../../../core/logger', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

describe('ReceiptPDFGenerator Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('buildFileName', () => {
    it('formats merchant, date, and reference number correctly', () => {
      const fileName = ReceiptPDFGenerator.buildFileName('FIBECO Electric', '2026-08-03', '88472910');
      expect(fileName).toBe('FIBECO_ELECTRIC_2026-08-03_88472910.pdf');
    });

    it('uses NREF when reference number is null or empty', () => {
      const fileName = ReceiptPDFGenerator.buildFileName('PLDT', '2026-08-03', null);
      expect(fileName).toBe('PLDT_2026-08-03_NREF.pdf');
    });

    it('truncates merchant name if longer than 20 characters', () => {
      const fileName = ReceiptPDFGenerator.buildFileName('VERY_LONG_MERCHANT_NAME_EXTRA_CHARS', '2026-08-03', '1234');
      expect(fileName.startsWith('VERY_LONG_MERCHANT_N')).toBe(true);
    });
  });

  describe('buildHTMLTemplate', () => {
    it('renders merchant and amount in HTML output', () => {
      const html = ReceiptPDFGenerator.buildHTMLTemplate({
        merchant: 'FIBECO',
        amount: 1840,
        date: '2026-08-03',
        dueDate: '2026-08-15',
        referenceNumber: '88472910',
        category: 'Utilities',
        rawOcrText: 'FIBECO ELECTRIC BILL 1840',
        parsedVia: 'TEMPLATE_REGEX',
        confidence: 95,
      });

      expect(html).toContain('FIBECO');
      expect(html).toContain('1,840.00');
      expect(html).toContain('88472910');
      expect(html).toContain('TEMPLATE_REGEX');
    });
  });

  describe('generate', () => {
    it('generates PDF file and moves it to DocumentDirectory', async () => {
      vi.mocked(Print.printToFileAsync).mockResolvedValue({
        uri: 'file:///tmp/print_123.pdf',
        numberOfPages: 1,
      });
      vi.mocked(FileSystem.getInfoAsync).mockImplementation(async (path) => {
        if (typeof path === 'string' && path.endsWith('pdfs/')) {
          return { exists: true, isDirectory: true, uri: path } as any;
        }
        return { exists: true, isDirectory: false, uri: path, size: 10240 } as any;
      });

      const result = await ReceiptPDFGenerator.generate({
        merchant: 'FIBECO',
        amount: 1840,
        date: '2026-08-03',
        category: 'Utilities',
        rawOcrText: 'FIBECO 1840',
        parsedVia: 'TEMPLATE_REGEX',
        confidence: 95,
      });

      expect(result.fileName).toBe('FIBECO_2026-08-03_NREF.pdf');
      expect(result.pdfPath).toContain('FIBECO_2026-08-03_NREF.pdf');
      expect(result.fileSizeBytes).toBe(10240);
      expect(FileSystem.moveAsync).toHaveBeenCalled();
    });

    it('returns empty fallback result when PDF generation fails', async () => {
      vi.mocked(Print.printToFileAsync).mockRejectedValue(new Error('Print service unavailable'));

      const result = await ReceiptPDFGenerator.generate({
        merchant: 'FIBECO',
        amount: 1840,
        date: '2026-08-03',
        category: 'Utilities',
        rawOcrText: 'FIBECO',
        parsedVia: 'MANUAL',
        confidence: 50,
      });

      expect(result.pdfPath).toBe('');
      expect(result.fileName).toBe('');
      expect(result.fileSizeBytes).toBe(0);
    });
  });
});
