import React from 'react';
import { View, Text } from 'react-native';
import { BarChart3 } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { analyticsStyles } from '../styles/analytics.styles';

export const EmptyAnalytics: React.FC = () => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[analyticsStyles.emptyCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <BarChart3 size={40} color={themeColors.subtext} />
      <Text style={[analyticsStyles.emptyText, { color: themeColors.subtext }]}>
        No spending data for this timeframe. Log expenses to view automated analytics and trends.
      </Text>
    </View>
  );
};
