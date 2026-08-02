import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react-native';
import { useDashboardStore } from '../store/dashboard.store';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export const HeroSpendingCard: React.FC = () => {
  const snapshot = useDashboardStore((s) => s.snapshot);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number | null>(null);

  const summary = snapshot?.spendingSummary;
  const trend = snapshot?.spendingTrend;

  const currentTotal = summary?.currentMonthTotal || 0;
  const historical = summary?.historicalMonths || [];

  const maxAmount = Math.max(...historical.map((h) => h.totalAmount), 1);
  const selectedData = selectedMonthIndex !== null ? historical[selectedMonthIndex] : null;

  const handleBarPress = (index: number) => {
    setSelectedMonthIndex(selectedMonthIndex === index ? null : index);
  };

  const formattedAmount = (selectedData ? selectedData.totalAmount : currentTotal).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.label}>
            {selectedData ? `${selectedData.monthLabel} Spending` : labels.dashboard.monthlyLabel}
          </Text>
          <View style={styles.amountRow}>
            <Text style={styles.currencySymbol}>₱</Text>
            <Text style={styles.amountText}>{formattedAmount}</Text>
          </View>
        </View>

        {trend && (
          <View style={[styles.trendBadge, { backgroundColor: trend.isFavorable ? colors.status.success : colors.status.danger }]}>
            {trend.direction === 'UP' ? (
              <TrendingUp size={12} color="#FFFFFF" strokeWidth={2.5} />
            ) : (
              <TrendingDown size={12} color="#FFFFFF" strokeWidth={2.5} />
            )}
            <Text style={styles.trendText}>
              {trend.direction === 'UP' ? '+' : '-'}{trend.percentageChange}%
            </Text>
          </View>
        )}
      </View>

      {/* Tooltip Card when a month bar is selected */}
      {selectedData && (
        <View style={styles.tooltipCard}>
          <View style={styles.tooltipRow}>
            <Calendar size={12} color="#FFFFFF" />
            <Text style={styles.tooltipMonth}>{selectedData.monthLabel} Summary</Text>
          </View>
          <Text style={styles.tooltipDetail}>
            Utilities: ₱{selectedData.utilityAmount.toLocaleString()} • {selectedData.transactionCount} transactions
          </Text>
        </View>
      )}

      {/* Dynamic HIG Bar Chart */}
      {historical.length > 0 && (
        <View style={styles.chartRow}>
          {historical.map((m, idx) => {
            const barHeight = Math.max(8, Math.round((m.totalAmount / maxAmount) * 44));
            const isSelected = selectedMonthIndex === idx;
            const isCurrent = idx === historical.length - 1;

            return (
              <TouchableOpacity
                key={m.monthLabel}
                style={styles.barCol}
                onPress={() => handleBarPress(idx)}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.bar,
                    (isCurrent || isSelected) && styles.activeBar,
                    { height: barHeight },
                  ]}
                />
                <Text style={[styles.barLabel, (isCurrent || isSelected) && styles.activeBarLabel]}>
                  {m.monthLabel}
                </Text>
              </TouchableOpacity>
            );
          })}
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
  tooltipCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: spacing.xs,
    borderRadius: radius.md,
    marginVertical: spacing.xs,
    gap: 2,
  },
  tooltipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tooltipMonth: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  tooltipDetail: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 10,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.12)',
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 7,
  },
  activeBar: {
    backgroundColor: colors.brand.coral,
  },
  barLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  activeBarLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
