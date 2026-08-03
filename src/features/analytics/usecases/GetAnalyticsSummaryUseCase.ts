import { Expense } from '../../expenses/domain/Expense';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdownItem';

export class GetAnalyticsSummaryUseCase {
  public execute(expenses: Expense[], timeframe: Timeframe = 'Month'): AnalyticsSummary {
    if (!expenses || expenses.length === 0) {
      return {
        totalSpent: 0,
        timeframe,
        topCategories: [],
        highestExpense: null,
      };
    }

    // 1. Total spent
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

    // 2. Category totals and breakdown percentages
    const categoryMap: Record<string, number> = {};
    expenses.forEach((e) => {
      const cat = e.category || 'Others';
      categoryMap[cat] = (categoryMap[cat] || 0) + e.amount;
    });

    const topCategories: CategoryBreakdownItem[] = Object.entries(categoryMap)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    // 3. Highest single expense
    const sortedExpenses = [...expenses].sort((a, b) => b.amount - a.amount);
    const highest = sortedExpenses[0];

    return {
      totalSpent,
      timeframe,
      topCategories,
      highestExpense: highest ? { title: highest.title, amount: highest.amount } : null,
    };
  }
}
