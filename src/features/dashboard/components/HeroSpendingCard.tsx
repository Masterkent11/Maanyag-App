import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TrendingUp, Award } from 'lucide-react-native';
import { useExpensesQuery } from '../../expenses/hooks/useExpensesQuery';
import { useAnalytics } from '../../analytics/hooks/useAnalytics';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useLabels } from '../../../shared/constants/labels';
import { useSettingsStore } from '../../../shared/stores/settings.store';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

export const HeroSpendingCard: React.FC = () => {
  const { expenses } = useExpensesQuery();
  const { summary } = useAnalytics(expenses, 'Month');
  const { themeColors } = useAppTheme();
  const labels = useLabels();
  const currencySymbol = useSettingsStore((s) => s.currencySymbol);

  const formattedAmount = summary.totalSpent.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <View
      style={[
        styles.stripContainer,
        { backgroundColor: themeColors.primary, borderColor: themeColors.border },
      ]}
    >
      <View style={styles.leftGroup}>
        <Text style={styles.label}>{labels.dashboard.monthlyLabel}</Text>
        <View style={styles.amountRow}>
          <Text style={[styles.currencySymbol, { color: themeColors.accent }]}>{currencySymbol}</Text>
          <Text style={styles.amountText}>{formattedAmount}</Text>
        </View>
      </View>

      {summary.highestExpense && (
        <View style={styles.rightGroup}>
          <Award size={12} color={themeColors.accent} />
          <Text style={styles.topMerchantText} numberOfLines={1}>
            {summary.highestExpense.title}
          </Text>
          <View style={styles.countBadge}>
            <TrendingUp size={10} color="#FFFFFF" />
            <Text style={styles.countText}>{summary.expenseCount}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  stripContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.md,
    marginVertical: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.lg,
  },
  leftGroup: {
    gap: 1,
  },
  label: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 10,
    fontWeight: '600',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  currencySymbol: {
    fontSize: 14,
    fontWeight: '800',
  },
  amountText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.md,
    maxWidth: '50%',
  },
  topMerchantText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    flexShrink: 1,
  },
  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
});
