import { SQLiteBudgetRepository } from '../../budgets/repositories/SQLiteBudgetRepository';
import { SQLiteExpenseRepository } from '../../expenses/repositories/SQLiteExpenseRepository';
import { BudgetSummary } from '../domain/entities/DashboardSnapshot';

export class GetBudgetProgressUseCase {
  constructor(
    private budgetRepo: typeof SQLiteBudgetRepository,
    private expenseRepo: SQLiteExpenseRepository
  ) {}

  public async execute(userId: string): Promise<BudgetSummary> {
    const budgets = await this.budgetRepo.getAll(userId);
    const expenses = await this.expenseRepo.getAll(userId);

    const now = new Date();
    const currMonth = now.getMonth();
    const currYear = now.getFullYear();

    const currMonthExpenses = expenses.filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === currMonth && d.getFullYear() === currYear;
    });

    const totalSpent = currMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
    const totalMonthlyLimit = budgets.reduce((sum, b) => sum + b.monthlyLimit, 0);

    const remainingAmount = Math.max(0, totalMonthlyLimit - totalSpent);
    const spentPercentage = totalMonthlyLimit > 0
      ? Math.round((totalSpent / totalMonthlyLimit) * 100)
      : 0;

    let thresholdState: 'HEALTHY' | 'WARNING_75' | 'CRITICAL_90' | 'BREACHED' = 'HEALTHY';
    if (spentPercentage >= 100) thresholdState = 'BREACHED';
    else if (spentPercentage >= 90) thresholdState = 'CRITICAL_90';
    else if (spentPercentage >= 75) thresholdState = 'WARNING_75';

    return {
      totalMonthlyLimit,
      totalSpent,
      remainingAmount,
      spentPercentage,
      thresholdState,
    };
  }
}
