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

    // No expenses yet — return empty array; presentation layer owns empty state.
    if (expenses.length === 0) return [];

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
        expiresAt: new Date(Date.now() + 86400000),
      };
      AICacheService.setCache(fingerprint, [insight]);
      return [insight];
    }

    // No cached insights — return empty; presentation layer owns empty state.
    return [];
  }
}
