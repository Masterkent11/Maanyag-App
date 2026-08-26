import { SQLiteExpenseRepository } from '../../expenses/repositories/SQLiteExpenseRepository';
import { MonthlyExpenseSummary } from '../domain/entities/DashboardSnapshot';

export class GetMonthlyExpenseSummaryUseCase {
  constructor(private expenseRepo: SQLiteExpenseRepository) {}

  public async execute(userId: string): Promise<MonthlyExpenseSummary> {
    const expenses = await this.expenseRepo.getAll(userId);

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const currentMonthExpenses = expenses.filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const currentMonthTotal = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
    const utilityTotal = currentMonthExpenses.filter((e) => e.isUtility).reduce((sum, e) => sum + e.amount, 0);

    const categoryBreakdown: Record<string, number> = {};
    currentMonthExpenses.forEach((e) => {
      categoryBreakdown[e.category] = (categoryBreakdown[e.category] || 0) + e.amount;
    });

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const historicalMonths: { monthLabel: string; totalAmount: number; utilityAmount: number; transactionCount: number }[] = [];

    for (let i = 5; i >= 0; i--) {
      const targetDate = new Date(currentYear, currentMonth - i, 1);
      const tMonth = targetDate.getMonth();
      const tYear = targetDate.getFullYear();

      const mExpenses = expenses.filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === tMonth && d.getFullYear() === tYear;
      });

      historicalMonths.push({
        monthLabel: monthNames[tMonth],
        totalAmount: mExpenses.reduce((sum, e) => sum + e.amount, 0),
        utilityAmount: mExpenses.filter((e) => e.isUtility).reduce((sum, e) => sum + e.amount, 0),
        transactionCount: mExpenses.length,
      });
    }

    return {
      currentMonthTotal,
      utilityTotal,
      categoryBreakdown,
      historicalMonths,
    };
  }
}
