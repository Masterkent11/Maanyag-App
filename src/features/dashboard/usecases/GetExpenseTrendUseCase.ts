import { SQLiteExpenseRepository } from '../../expenses/repositories/SQLiteExpenseRepository';
import { ExpenseTrend } from '../domain/entities/DashboardSnapshot';

export class GetExpenseTrendUseCase {
  constructor(private expenseRepo: SQLiteExpenseRepository) {}

  public async execute(userId: string): Promise<ExpenseTrend> {
    const expenses = await this.expenseRepo.getAll(userId);

    const now = new Date();
    const currMonth = now.getMonth();
    const currYear = now.getFullYear();

    const prevMonthDate = new Date(currYear, currMonth - 1, 1);
    const prevMonth = prevMonthDate.getMonth();
    const prevYear = prevMonthDate.getFullYear();

    const currTotal = expenses
      .filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === currMonth && d.getFullYear() === currYear;
      })
      .reduce((sum, e) => sum + e.amount, 0);

    const prevTotal = expenses
      .filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === prevMonth && d.getFullYear() === prevYear;
      })
      .reduce((sum, e) => sum + e.amount, 0);

    if (prevTotal === 0) {
      return {
        percentageChange: 0,
        direction: 'FLAT',
        comparisonPeriodLabel: 'vs last month',
        isFavorable: true,
      };
    }

    const pct = ((currTotal - prevTotal) / prevTotal) * 100;
    const rounded = Math.round(pct * 10) / 10;

    return {
      percentageChange: Math.abs(rounded),
      direction: rounded > 0 ? 'UP' : rounded < 0 ? 'DOWN' : 'FLAT',
      comparisonPeriodLabel: 'vs last month',
      isFavorable: rounded <= 0,
    };
  }
}
