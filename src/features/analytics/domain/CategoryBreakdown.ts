export interface CategoryBreakdownItem {
  category: string;
  amount: number;
  percentage: number;
  color?: string;
}

export interface CategoryBreakdown {
  items: CategoryBreakdownItem[];
  totalAmount: number;
}
