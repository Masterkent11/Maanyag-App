import React, { useState, useMemo } from 'react';
import { View } from 'react-native';
import { Expense } from '../../expenses/domain/Expense';
import { Timeframe } from '../domain/AnalyticsSummary';
import { GetAnalyticsSummaryUseCase } from '../usecases/GetAnalyticsSummaryUseCase';
import { GetChartDataUseCase } from '../usecases/GetChartDataUseCase';
import { AnalyticsGraph } from './AnalyticsGraph';
import { AnalyticsSummaryCard } from './AnalyticsSummaryCard';
import { CategoryBreakdown } from './CategoryBreakdown';
import { analyticsSectionStyles } from '../styles/analyticsSection.styles';

const getAnalyticsSummaryUseCase = new GetAnalyticsSummaryUseCase();
const getChartDataUseCase = new GetChartDataUseCase();

export const AnalyticsSection: React.FC<{ expenses: Expense[] }> = ({ expenses }) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('Month');

  // Business logic delegating to use cases
  const summary = useMemo(() => {
    return getAnalyticsSummaryUseCase.execute(expenses, timeframe);
  }, [expenses, timeframe]);

  const chartData = useMemo(() => {
    return getChartDataUseCase.execute(expenses, timeframe);
  }, [expenses, timeframe]);

  return (
    <View style={analyticsSectionStyles.container}>
      {/* 1. Interactive Multi-mode Graph */}
      <AnalyticsGraph
        chartData={chartData}
        topCategories={summary.topCategories}
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
      />

      {/* 2. Total Summary Hero Card */}
      <AnalyticsSummaryCard summary={summary} rawExpenses={expenses} />

      {/* 3. Category Breakdown */}
      <CategoryBreakdown categories={summary.topCategories} />
    </View>
  );
};
