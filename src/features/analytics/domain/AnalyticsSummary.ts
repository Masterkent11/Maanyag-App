import { ChartPoint } from './ChartPoint';
import { CategoryBreakdownItem } from './CategoryBreakdown';

export type Timeframe = 'Day' | 'Week' | 'Month' | 'Year';

export interface AnalyticsSummary {
  totalSpent: number;
  averageExpense: number;
  highestExpense: { title: string; amount: number } | null;
  lowestExpense: { title: string; amount: number } | null;
  cashflow: number;
  growthPercentage: number;
  timeframe: Timeframe;
  trendPoints: ChartPoint[];
  topCategories: CategoryBreakdownItem[];
  expenseCount: number;
}
