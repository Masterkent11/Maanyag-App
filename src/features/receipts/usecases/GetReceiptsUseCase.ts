import { ReceiptRepositoryFactory } from '../repositories/ReceiptRepositoryFactory';
import { Receipt } from '../domain/Receipt';

export class GetReceiptsUseCase {
  static async execute(userId: string): Promise<Receipt[]> {
    const repo = ReceiptRepositoryFactory.getRepository();
    let list = await repo.getAll(userId);
    if (list.length === 0) {
      const r1 = await repo.create({
        id: 'rcpt_fibeco_1',
        userId,
        originalImagePath: 'file://fibeco.jpg',
        webpImagePath: 'file://fibeco.webp',
        rawOcrText: 'FIBECO ELECTRIC BILL\nTOTAL AMOUNT DUE: P 1,840.00\nREF NO: 88472910\nDUE DATE: 2026-08-15',
        parsedJson: {
          merchant: 'FIBECO',
          amount: 1840.00,
          date: '2026-08-01',
          dueDate: '2026-08-15',
          referenceNumber: '88472910',
          accountNumber: null,
          category: 'Electricity',
          confidence: 0.95,
          parsedVia: 'TEMPLATE_REGEX',
        },
        merchant: 'FIBECO',
        amount: 1840.00,
        date: '2026-08-01',
        dueDate: '2026-08-15',
        referenceNumber: '88472910',
        fingerprint: 'fp_a98f12_fibeco',
        confidenceScore: 0.95,
      });
      const r2 = await repo.create({
        id: 'rcpt_water_1',
        userId,
        originalImagePath: 'file://water.jpg',
        webpImagePath: 'file://water.webp',
        rawOcrText: 'BUKIDNON WATER DISTRICT\nAMOUNT DUE: P 420.00\nACCOUNT NO: 004-9812\nDUE DATE: 2026-08-18',
        parsedJson: {
          merchant: 'Water District',
          amount: 420.00,
          date: '2026-07-28',
          dueDate: '2026-08-18',
          referenceNumber: '004-9812',
          accountNumber: null,
          category: 'Water',
          confidence: 0.95,
          parsedVia: 'TEMPLATE_REGEX',
        },
        merchant: 'Water District',
        amount: 420.00,
        date: '2026-07-28',
        dueDate: '2026-08-18',
        referenceNumber: '004-9812',
        fingerprint: 'fp_b77c43_water',
        confidenceScore: 0.95,
      });
      return [r1, r2];
    }
    return list;
  }
}
