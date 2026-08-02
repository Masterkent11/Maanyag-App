import { SQLiteAIInsightRepository } from '../repositories/SQLiteAIInsightRepository';
import { GeminiAIProvider } from '../../../infrastructure/ai/GeminiAIProvider';
import { SQLiteExpenseRepository } from '../../expenses/repositories/SQLiteExpenseRepository';
import { FinancialInsight } from '../domain/entities/DashboardSnapshot';
import { AICacheService } from '../application/services/AICacheService';

export class GenerateFinancialInsightsUseCase {
  constructor(
    private aiInsightRepo: typeof SQLiteAIInsightRepository,
    private aiProvider: GeminiAIProvider,
    private expenseRepo: SQLiteExpenseRepository
  ) {}

  public async execute(userId: string): Promise<FinancialInsight[]> {
    const expenses = await this.expenseRepo.getAll(userId);
    const fingerprint = AICacheService.generateFingerprint(expenses);

    const cached = AICacheService.getCached(fingerprint);
    if (cached) return cached;

    const dbCachedList = await this.aiInsightRepo.getLatest(userId);
    const dbCached = dbCachedList && dbCachedList.length > 0 ? dbCachedList[0] : null;

    if (dbCached) {
      const insight: FinancialInsight = {
        id: dbCached.id,
        title: dbCached.title,
        description: dbCached.description,
        type: 'SAVINGS_OPPORTUNITY',
        severity: 'INFO',
        source: 'RULE_ENGINE',
        confidenceScore: 0.9,
        generatedAt: new Date(dbCached.createdAt),
        expiresAt: new Date(Date.now() + 1000 * 3600 * 24),
      };
      AICacheService.setCache(fingerprint, [insight]);
      return [insight];
    }

    const defaultInsight: FinancialInsight = {
      id: 'ins_1',
      title: 'Utility bills reduced by 14% this month!',
      description: 'You spend 43% more on Food than last month. You can save ₱2,300 by reducing coffee & dining purchases.',
      type: 'SAVINGS_OPPORTUNITY',
      severity: 'INFO',
      source: 'RULE_ENGINE',
      confidenceScore: 0.95,
      generatedAt: new Date(),
      expiresAt: new Date(Date.now() + 1000 * 3600 * 24),
    };

    AICacheService.setCache(fingerprint, [defaultInsight]);
    return [defaultInsight];
  }
}
