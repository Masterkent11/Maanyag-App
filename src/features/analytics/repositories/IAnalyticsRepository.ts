import { Expense } from '../../expenses/domain/Expense';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';

export interface IAnalyticsRepository {
  getExpenses(userId: string): Promise<Expense[]>;
  getSummary(userId: string, timeframe?: Timeframe): Promise<AnalyticsSummary>;
}
