import { IAnalyticsRepository } from './IAnalyticsRepository';
import { ExpenseRepository } from '../../expenses/repositories/ExpenseRepository';
import { Expense } from '../../expenses/domain/Expense';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';
import { AnalyticsCalculator } from '../services/AnalyticsCalculator';

export class AnalyticsRepository implements IAnalyticsRepository {
  constructor(private readonly expenseRepository: ExpenseRepository) {}

  public async getExpenses(userId: string): Promise<Expense[]> {
    return this.expenseRepository.getAll(userId);
  }

  public async getSummary(userId: string, timeframe: Timeframe = 'Month'): Promise<AnalyticsSummary> {
    const expenses = await this.expenseRepository.getAll(userId);
    return AnalyticsCalculator.buildSummary(expenses, timeframe);
  }
}
