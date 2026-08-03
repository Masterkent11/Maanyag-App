import { Expense } from '../../expenses/domain/Expense';
import { ChartPoint } from '../domain/ChartPoint';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdown';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';

export class AnalyticsCalculator {
  public static calculateDailyTrend(expenses: Expense[]): ChartPoint[] {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();

    return days.map((label, dayIndex) => {
      const dayTotal = expenses
        .filter((e) => new Date(e.date).getDay() === dayIndex)
        .reduce((sum, e) => sum + e.amount, 0);

      // Map day index to deterministic timestamp in current week
      const pointDate = new Date(now);
      pointDate.setDate(now.getDate() - (now.getDay() - dayIndex));
      pointDate.setHours(0, 0, 0, 0);

      return {
        timestamp: pointDate.getTime(),
        value: dayTotal,
        label,
        dateStr: pointDate.toISOString().split('T')[0],
      };
    });
  }

  public static calculateWeeklyTrend(expenses: Expense[]): ChartPoint[] {
    const weeks = ['W1', 'W2', 'W3', 'W4'];
    const now = new Date();

    return weeks.map((label, weekIdx) => {
      const weekTotal = expenses
        .filter((e) => {
          const d = new Date(e.date).getDate();
          return Math.floor((d - 1) / 7) === weekIdx;
        })
        .reduce((sum, e) => sum + e.amount, 0);

      const pointDate = new Date(now.getFullYear(), now.getMonth(), weekIdx * 7 + 1);

      return {
        timestamp: pointDate.getTime(),
        value: weekTotal,
        label,
        dateStr: pointDate.toISOString().split('T')[0],
      };
    });
  }

  public static calculateMonthlyTrend(expenses: Expense[]): ChartPoint[] {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const currentMonth = now.getMonth();

    const visibleMonths = Array.from({ length: 6 }, (_, i) => {
      const idx = (currentMonth - 5 + i + 12) % 12;
      return { label: months[idx], monthIndex: idx };
    });

    return visibleMonths.map(({ label, monthIndex }) => {
      const monthTotal = expenses
        .filter((e) => new Date(e.date).getMonth() === monthIndex)
        .reduce((sum, e) => sum + e.amount, 0);

      const pointDate = new Date(now.getFullYear(), monthIndex, 1);

      return {
        timestamp: pointDate.getTime(),
        value: monthTotal,
        label,
        dateStr: pointDate.toISOString().split('T')[0],
      };
    });
  }

  public static calculateYearlyTrend(expenses: Expense[]): ChartPoint[] {
    const currentYear = new Date().getFullYear();
    const years = [currentYear - 3, currentYear - 2, currentYear - 1, currentYear];

    return years.map((yearNum) => {
      const yearTotal = expenses
        .filter((e) => new Date(e.date).getFullYear() === yearNum)
        .reduce((sum, e) => sum + e.amount, 0);

      const pointDate = new Date(yearNum, 0, 1);

      return {
        timestamp: pointDate.getTime(),
        value: yearTotal,
        label: String(yearNum),
        dateStr: pointDate.toISOString().split('T')[0],
      };
    });
  }

  public static calculateCategoryBreakdown(expenses: Expense[]): CategoryBreakdownItem[] {
    if (!expenses || expenses.length === 0) return [];

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const categoryMap: Record<string, number> = {};

    expenses.forEach((e) => {
      const cat = e.category || 'Others';
      categoryMap[cat] = (categoryMap[cat] || 0) + e.amount;
    });

    return Object.entries(categoryMap)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }

  public static calculateAverageExpense(expenses: Expense[]): number {
    if (!expenses || expenses.length === 0) return 0;
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    return Math.round((total / expenses.length) * 100) / 100;
  }

  public static calculateHighestExpense(expenses: Expense[]): { title: string; amount: number } | null {
    if (!expenses || expenses.length === 0) return null;
    const sorted = [...expenses].sort((a, b) => b.amount - a.amount);
    return { title: sorted[0].title, amount: sorted[0].amount };
  }

  public static calculateLowestExpense(expenses: Expense[]): { title: string; amount: number } | null {
    if (!expenses || expenses.length === 0) return null;
    const sorted = [...expenses].sort((a, b) => a.amount - b.amount);
    return { title: sorted[0].title, amount: sorted[0].amount };
  }

  public static calculateCashflow(expenses: Expense[]): number {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }

  public static calculateGrowthPercentage(currentTotal: number, previousTotal: number): number {
    if (previousTotal === 0) return currentTotal > 0 ? 100 : 0;
    return Math.round(((currentTotal - previousTotal) / previousTotal) * 100);
  }

  public static buildSummary(expenses: Expense[], timeframe: Timeframe = 'Month'): AnalyticsSummary {
    const safeExpenses = expenses || [];
    const totalSpent = safeExpenses.reduce((sum, e) => sum + e.amount, 0);

    let trendPoints: ChartPoint[] = [];
    if (timeframe === 'Day') trendPoints = this.calculateDailyTrend(safeExpenses);
    else if (timeframe === 'Week') trendPoints = this.calculateWeeklyTrend(safeExpenses);
    else if (timeframe === 'Year') trendPoints = this.calculateYearlyTrend(safeExpenses);
    else trendPoints = this.calculateMonthlyTrend(safeExpenses);

    return {
      totalSpent,
      averageExpense: this.calculateAverageExpense(safeExpenses),
      highestExpense: this.calculateHighestExpense(safeExpenses),
      lowestExpense: this.calculateLowestExpense(safeExpenses),
      cashflow: this.calculateCashflow(safeExpenses),
      growthPercentage: 0,
      timeframe,
      trendPoints,
      topCategories: this.calculateCategoryBreakdown(safeExpenses),
      expenseCount: safeExpenses.length,
    };
  }
}
