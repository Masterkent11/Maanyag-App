import { Expense } from '../../expenses/domain/Expense';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';
import { AnalyticsCalculator } from '../services/AnalyticsCalculator';
import { ExpenseRepository } from '../../expenses/repositories/ExpenseRepository';

export class GetAnalyticsSummaryUseCase {
  constructor(private readonly expenseRepo?: ExpenseRepository) {}

  public async executeFromRepo(userId: string, timeframe: Timeframe = 'Month'): Promise<AnalyticsSummary> {
    if (!this.expenseRepo) {
      return AnalyticsCalculator.buildSummary([], timeframe);
    }
    const expenses = await this.expenseRepo.getAll(userId);
    return AnalyticsCalculator.buildSummary(expenses, timeframe);
  }

  public execute(expenses: Expense[], timeframe: Timeframe = 'Month'): AnalyticsSummary {
    return AnalyticsCalculator.buildSummary(expenses || [], timeframe);
  }
}
