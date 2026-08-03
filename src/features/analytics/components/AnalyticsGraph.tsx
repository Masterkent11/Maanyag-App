import React, { useState, useMemo } from 'react';
import { View } from 'react-native';
import { ChartPoint } from '../domain/ChartPoint';
import { Timeframe, ChartType } from '../domain/AnalyticsSummary';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdownItem';
import { TimeframeSelector } from './AnalyticsGraph/TimeframeSelector';
import { ChartDropdown } from './AnalyticsGraph/ChartDropdown';
import { LineChart } from './AnalyticsGraph/LineChart';
import { BarChart } from './AnalyticsGraph/BarChart';
import { PieChart } from './AnalyticsGraph/PieChart';
import { CHART_DIMENSIONS } from '../utils/analytics.constants';
import { calculateChartPoints } from '../utils/chart.utils';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { analyticsGraphStyles } from '../styles/analyticsGraph.styles';

interface AnalyticsGraphProps {
  chartData: ChartPoint[];
  topCategories: CategoryBreakdownItem[];
  timeframe: Timeframe;
  onTimeframeChange: (tf: Timeframe) => void;
}

export const AnalyticsGraph: React.FC<AnalyticsGraphProps> = ({
  chartData,
  topCategories,
  timeframe,
  onTimeframeChange,
}) => {
  const { themeColors } = useAppTheme();
  const [chartType, setChartType] = useState<ChartType>('Line');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);

  const primaryColor = themeColors.primary;

  const points = useMemo(() => {
    return calculateChartPoints(
      chartData,
      CHART_DIMENSIONS.SVG_WIDTH,
      CHART_DIMENSIONS.SVG_HEIGHT,
      CHART_DIMENSIONS.PADDING_X,
      CHART_DIMENSIONS.PADDING_Y
    );
  }, [chartData]);

  return (
    <View style={[analyticsGraphStyles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <View style={analyticsGraphStyles.controlsRow}>
        <TimeframeSelector
          timeframe={timeframe}
          onSelectTimeframe={onTimeframeChange}
          primaryColor={primaryColor}
        />

        <ChartDropdown
          chartType={chartType}
          isOpen={isDropdownOpen}
          onOpen={() => setIsDropdownOpen(true)}
          onClose={() => setIsDropdownOpen(false)}
          onSelectChartType={setChartType}
          primaryColor={primaryColor}
        />
      </View>

      {chartType === 'Line' && (
        <LineChart
          points={points}
          selectedIndex={selectedIndex}
          onSelectPoint={setSelectedIndex}
          primaryColor={primaryColor}
        />
      )}

      {chartType === 'Bar' && (
        <BarChart
          points={points}
          selectedIndex={selectedIndex}
          onSelectPoint={setSelectedIndex}
          primaryColor={primaryColor}
        />
      )}

      {chartType === 'Pie' && (
        <PieChart categories={topCategories} primaryColor={primaryColor} />
      )}
    </View>
  );
};
