import React from 'react';
import { View, Text } from 'react-native';
import { TrendingUp, Award } from 'lucide-react-native';
import { AnalyticsSummary as AnalyticsSummaryDTO } from '../domain/AnalyticsSummary';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { analyticsStyles } from '../styles/analytics.styles';

interface AnalyticsSummaryProps {
  summary: AnalyticsSummaryDTO;
}

export const AnalyticsSummary: React.FC<AnalyticsSummaryProps> = ({ summary }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[analyticsStyles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <View style={analyticsStyles.headerRow}>
        <Text style={[analyticsStyles.subtitleText, { color: themeColors.subtext }]}>
          {summary.timeframe}ly Total Spending
        </Text>
      </View>

      <CurrencyText amount={summary.totalSpent} style={[analyticsStyles.amountText, { color: themeColors.text }]} />

      <View style={analyticsStyles.trendGroup}>
        <TrendingUp size={16} color={themeColors.primary} />
        <Text style={[analyticsStyles.trendText, { color: themeColors.subtext }]}>
          Avg: ₱{summary.averageExpense.toLocaleString()} / expense ({summary.expenseCount} entries)
        </Text>
      </View>

      {summary.highestExpense && (
        <View style={analyticsStyles.trendGroup}>
          <Award size={16} color={themeColors.primary} />
          <Text style={[analyticsStyles.trendText, { color: themeColors.subtext }]}>
            Highest: {summary.highestExpense.title} (₱{summary.highestExpense.amount.toLocaleString()})
          </Text>
        </View>
      )}
    </View>
  );
};
