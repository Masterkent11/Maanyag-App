import { useMemo } from 'react';
import { AnalyticsSummary } from '../domain/AnalyticsSummary';
import { AnalyticsMapper, WagmiChartDataPoint } from '../utils/analytics.mapper';

export function useChartData(summary: AnalyticsSummary): WagmiChartDataPoint[] {
  return useMemo(() => {
    return AnalyticsMapper.toWagmiDataset(summary.trendPoints);
  }, [summary.trendPoints]);
}
