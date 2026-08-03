import React from 'react';
import { View, Text } from 'react-native';
import { TrendingUp } from 'lucide-react-native';
import { AnalyticsSummary } from '../domain/AnalyticsSummary';
import { Expense } from '../../expenses/domain/Expense';
import { ExportActions } from './ExportActions';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { analyticsSectionStyles } from '../styles/analyticsSection.styles';

interface AnalyticsSummaryCardProps {
  summary: AnalyticsSummary;
  rawExpenses: Expense[];
}

export const AnalyticsSummaryCard: React.FC<AnalyticsSummaryCardProps> = ({ summary, rawExpenses }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[analyticsSectionStyles.heroCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <View style={analyticsSectionStyles.heroRow}>
        <View>
          <Text style={[analyticsSectionStyles.heroSub, { color: themeColors.subtext }]}>
            {summary.timeframe}ly Spending Total
          </Text>
          <CurrencyText amount={summary.totalSpent} style={[analyticsSectionStyles.heroAmount, { color: themeColors.text }]} />
        </View>
        <ExportActions expenses={rawExpenses} totalSpent={summary.totalSpent} />
      </View>

      <View style={analyticsSectionStyles.trendInfo}>
        <TrendingUp size={14} color={themeColors.primary} />
        <Text style={[analyticsSectionStyles.trendText, { color: themeColors.subtext }]}>
          Highest expense logged: {summary.highestExpense ? `${summary.highestExpense.title} (₱${summary.highestExpense.amount.toLocaleString()})` : 'None'}
        </Text>
      </View>
    </View>
  );
};
