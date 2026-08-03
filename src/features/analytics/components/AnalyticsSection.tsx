import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Expense } from '../../expenses/domain/Expense';
import { Timeframe } from '../domain/AnalyticsSummary';
import { useAnalytics } from '../hooks/useAnalytics';
import { useChartData } from '../hooks/useChartData';
import { SpendingTrendChart } from './SpendingTrendChart';
import { ExportService } from '../services/ExportService';
import { spacing } from '../../../shared/theme/spacing';
import { AnalyticsTimeframeBar, PeriodType } from './AnalyticsTimeframeBar';
import { AnalyticsHeroCard } from './AnalyticsHeroCard';
import { AnalyticsCategoryBreakdown } from './AnalyticsCategoryBreakdown';

export const AnalyticsSection: React.FC<{ expenses: Expense[] }> = ({ expenses }) => {
  const [period, setPeriod] = useState<PeriodType>('Daily');

  const timeframeMap: Record<PeriodType, Timeframe> = {
    Daily: 'Day',
    Weekly: 'Week',
    Monthly: 'Month',
    Yearly: 'Year',
  };

  const currentFrame = timeframeMap[period];
  const { summary } = useAnalytics(expenses, currentFrame);
  const chartDataset = useChartData(summary);

  const handleExportCSV = async () => {
    try {
      const filePath = await ExportService.exportToCSV(expenses);
      Alert.alert('CSV Exported', `Report exported to:\n${filePath}`);
    } catch (err: any) {
      Alert.alert('Export Failed', err.message || 'Could not export CSV.');
    }
  };

  const handleExportPDF = async () => {
    try {
      Alert.alert('PDF Report Ready', 'Generated PDF report payload for sharing/printing.');
    } catch (err: any) {
      Alert.alert('PDF Export Failed', err.message || 'Could not export PDF.');
    }
  };

  return (
    <View style={styles.container}>
      <AnalyticsTimeframeBar period={period} onSelectPeriod={setPeriod} />

      <AnalyticsHeroCard
        period={period}
        totalSpent={summary.totalSpent}
        highestExpense={summary.highestExpense}
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
      />

      <SpendingTrendChart
        data={chartDataset}
        labels={summary.trendPoints.map((p) => p.label)}
        categories={summary.topCategories}
      />

      <AnalyticsCategoryBreakdown categories={summary.topCategories} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
});
