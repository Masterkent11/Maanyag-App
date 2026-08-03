export interface ChartPoint {
  label: string;
  value: number;
  date?: string;
  category?: string;
}

export interface ComputedChartPoint extends ChartPoint {
  x: number;
  y: number;
}
