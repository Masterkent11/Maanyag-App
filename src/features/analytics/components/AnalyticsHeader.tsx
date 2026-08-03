import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Timeframe } from '../domain/AnalyticsSummary';
import { TIMEFRAMES } from '../utils/analytics.constants';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { analyticsStyles } from '../styles/analytics.styles';

interface AnalyticsHeaderProps {
  timeframe: Timeframe;
  onSelectTimeframe: (tf: Timeframe) => void;
}

export const AnalyticsHeader: React.FC<AnalyticsHeaderProps> = ({ timeframe, onSelectTimeframe }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={analyticsStyles.card}>
      <View style={analyticsStyles.headerRow}>
        <Text style={[analyticsStyles.titleText, { color: themeColors.text }]}>Analytics & Trends</Text>
      </View>

      {/* Timeframe Pill Controls: Day | Week | Month | Year */}
      <View style={[analyticsStyles.timeframeGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : themeColors.surface }]}>
        {TIMEFRAMES.map((tf) => {
          const isActive = timeframe === tf;
          return (
            <TouchableOpacity
              key={tf}
              onPress={() => onSelectTimeframe(tf as Timeframe)}
              style={[
                analyticsStyles.timeframePill,
                isActive && { backgroundColor: themeColors.primary },
              ]}
              activeOpacity={0.8}
            >
              <Text style={[analyticsStyles.timeframeText, { color: isActive ? '#FFFFFF' : themeColors.subtext }]}>{tf}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
