import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TrendingUp, Award } from 'lucide-react-native';
import { useExpensesQuery } from '../../expenses/hooks/useExpensesQuery';
import { useAnalytics } from '../../analytics/hooks/useAnalytics';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export const HeroSpendingCard: React.FC = () => {
  const { expenses } = useExpensesQuery();
  const { summary } = useAnalytics(expenses, 'Month');

  const totalAmount = summary.totalSpent;
  const formattedAmount = totalAmount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.label}>Gastos ngayong buwan</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currencySymbol}>₱</Text>
            <Text style={styles.amountText}>{formattedAmount}</Text>
          </View>
        </View>

        <View style={[styles.trendBadge, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
          <TrendingUp size={12} color="#FFFFFF" strokeWidth={2.5} />
          <Text style={styles.trendText}>{summary.expenseCount} entries</Text>
        </View>
      </View>

      {summary.highestExpense && (
        <View style={styles.subInfoRow}>
          <Award size={13} color={colors.brand.coral} />
          <Text style={styles.subInfoText}>
            Pinakamataas: {summary.highestExpense.title} (₱{summary.highestExpense.amount.toLocaleString()})
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.brand.primary,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: colors.brand.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    gap: spacing.xs,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  label: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: typography.sizes.xs,
    fontWeight: '600',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 2,
  },
  currencySymbol: {
    color: colors.brand.coral,
    fontSize: typography.sizes.lg,
    fontWeight: '800',
    marginRight: 2,
  },
  amountText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
  },
  trendText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  subInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.15)',
  },
  subInfoText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
    fontWeight: '500',
  },
});
