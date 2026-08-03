import { CategoryBreakdownItem } from './CategoryBreakdownItem';

export type Timeframe = 'Day' | 'Week' | 'Month' | 'Year';
export type ChartType = 'Line' | 'Bar' | 'Pie';

export interface AnalyticsSummary {
  totalSpent: number;
  timeframe: Timeframe;
  topCategories: CategoryBreakdownItem[];
  highestExpense: {
    title: string;
    amount: number;
  } | null;
}
