import { Expense } from '../../expenses/domain/Expense';
import { ChartPoint } from '../domain/ChartPoint';
import { Timeframe } from '../domain/AnalyticsSummary';

export class GetChartDataUseCase {
  public execute(expenses: Expense[], timeframe: Timeframe = 'Month'): ChartPoint[] {
    const safeExpenses = expenses || [];

    if (timeframe === 'Day') {
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return days.map((label, dayIndex) => {
        const total = safeExpenses
          .filter((e) => new Date(e.date).getDay() === dayIndex)
          .reduce((sum, e) => sum + e.amount, 0);
        return { label, value: total };
      });
    }

    if (timeframe === 'Week') {
      const weeks = ['W1', 'W2', 'W3', 'W4'];
      return weeks.map((label, weekIdx) => {
        const total = safeExpenses
          .filter((e) => {
            const date = new Date(e.date).getDate();
            return Math.floor((date - 1) / 7) === weekIdx;
          })
          .reduce((sum, e) => sum + e.amount, 0);
        return { label, value: total };
      });
    }

    if (timeframe === 'Year') {
      const currentYear = new Date().getFullYear();
      const years = [currentYear - 3, currentYear - 2, currentYear - 1, currentYear];
      return years.map((yearNum) => {
        const total = safeExpenses
          .filter((e) => new Date(e.date).getFullYear() === yearNum)
          .reduce((sum, e) => sum + e.amount, 0);
        return { label: String(yearNum), value: total };
      });
    }

    // Default: Month (Jan - Dec or 6-month window)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    // Display 6 months leading up to current month
    const visibleMonths = Array.from({ length: 6 }, (_, i) => {
      const idx = (currentMonth - 5 + i + 12) % 12;
      return { label: months[idx], monthIndex: idx };
    });

    return visibleMonths.map(({ label, monthIndex }) => {
      const total = safeExpenses
        .filter((e) => new Date(e.date).getMonth() === monthIndex)
        .reduce((sum, e) => sum + e.amount, 0);
      return { label, value: total };
    });
  }
}
