import { GetMonthlyExpenseSummaryUseCase } from '../../usecases/GetMonthlyExpenseSummaryUseCase';
import { GetExpenseTrendUseCase } from '../../usecases/GetExpenseTrendUseCase';
import { GetBudgetProgressUseCase } from '../../usecases/GetBudgetProgressUseCase';
import { GetUpcomingRemindersUseCase } from '../../usecases/GetUpcomingRemindersUseCase';
import { GetRecentReceiptsUseCase } from '../../usecases/GetRecentReceiptsUseCase';
import { GenerateFinancialInsightsUseCase } from '../../usecases/GenerateFinancialInsightsUseCase';
import { DashboardSnapshot } from '../../domain/entities/DashboardSnapshot';

export class DashboardAggregatorService {
  constructor(
    private monthlySummaryUC: GetMonthlyExpenseSummaryUseCase,
    private trendUC: GetExpenseTrendUseCase,
    private budgetProgressUC: GetBudgetProgressUseCase,
    private upcomingRemindersUC: GetUpcomingRemindersUseCase,
    private recentReceiptsUC: GetRecentReceiptsUseCase,
    private insightsUC: GenerateFinancialInsightsUseCase
  ) {}

  public async getSnapshot(userId: string): Promise<DashboardSnapshot> {
    const [spendingSummary, spendingTrend, budgetProgress, upcomingBills, recentReceipts, financialInsights] =
      await Promise.all([
        this.monthlySummaryUC.execute(userId),
        this.trendUC.execute(userId),
        this.budgetProgressUC.execute(userId),
        this.upcomingRemindersUC.execute(userId),
        this.recentReceiptsUC.execute(userId),
        this.insightsUC.execute(userId),
      ]);

    return {
      readModelId: `snap_${userId}_${Date.now()}`,
      generatedAt: new Date(),
      spendingSummary,
      spendingTrend,
      budgetProgress,
      upcomingBills,
      recentReceipts,
      financialInsights,
      subscriptionCandidates: [
        {
          candidateId: 'sub_cand_1',
          merchantName: 'Netflix',
          canonicalMerchantId: 'NETFLIX',
          detectedMonthlyAmount: 549,
          detectionSource: 'RECEIPT_OCR',
          confidenceScore: 0.98,
          status: 'PENDING',
          lastBillingDate: new Date(),
          nextEstimatedBillingDate: new Date(Date.now() + 1000 * 3600 * 24 * 30),
        },
      ],
    };
  }
}
