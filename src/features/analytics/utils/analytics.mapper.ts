import { ChartPoint } from '../domain/ChartPoint';

export interface WagmiChartDataPoint {
  timestamp: number;
  value: number;
}

export class AnalyticsMapper {
  public static toWagmiDataset(points: ChartPoint[]): WagmiChartDataPoint[] {
    if (!points || points.length === 0) {
      return [{ timestamp: Date.now(), value: 0 }];
    }

    return points.map((p) => ({
      timestamp: p.timestamp || Date.now(),
      value: Math.max(0, p.value),
    }));
  }
}
