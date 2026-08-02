import { describe, it, expect, vi } from 'vitest';
import { ExportService } from './ExportService';
import { Expense } from '../../expenses/domain/Expense';

vi.mock('expo-file-system', () => ({
  documentDirectory: '/tmp/',
  cacheDirectory: '/tmp/',
  writeAsStringAsync: vi.fn().mockResolvedValue(undefined),
  EncodingType: { UTF8: 'utf8' },
}));

describe('ExportService Unit Tests', () => {
  const sampleExpenses: Expense[] = [
    {
      id: 'exp_1',
      userId: 'usr_1',
      title: 'FIBECO Electricity',
      amount: 1840.0,
      category: 'Electricity',
      paymentMethod: 'Cash',
      date: '2026-08-01',
      isUtility: true,
      notes: 'Paid on time',
      syncStatus: 'SYNCED',
      createdAt: '2026-08-01T00:00:00Z',
      updatedAt: '2026-08-01T00:00:00Z',
    },
  ];

  it('generates clean CSV file path', async () => {
    const path = await ExportService.exportToCSV(sampleExpenses);
    expect(path).toContain('.csv');
  });

  it('generates HTML string for PDF printing', () => {
    const html = ExportService.generatePDFHTML(sampleExpenses, 1840.0);
    expect(html).toContain('FIBECO Electricity');
    expect(html).toContain('₱1,840.00');
  });
});
