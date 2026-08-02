import { SQLiteReceiptRepository } from '../../receipts/repositories/SQLiteReceiptRepository';
import { RecentReceiptSummary } from '../domain/entities/DashboardSnapshot';
import { MerchantNormalizerService } from '../application/services/MerchantNormalizerService';

export class GetRecentReceiptsUseCase {
  constructor(private receiptRepo: SQLiteReceiptRepository) {}

  public async execute(userId: string): Promise<RecentReceiptSummary[]> {
    const receipts = await this.receiptRepo.getAll(userId);

    return receipts
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
      .map((r) => {
        const merchantName = r.merchant || 'General Store';
        const canonical = MerchantNormalizerService.normalize(merchantName);
        return {
          id: r.id,
          merchant: canonical.displayName,
          category: r.parsedJson?.category || 'General',
          amount: r.amount || 0,
          date: new Date(r.createdAt),
          referenceNumber: r.referenceNumber || 'N/A',
        };
      });
  }
}
