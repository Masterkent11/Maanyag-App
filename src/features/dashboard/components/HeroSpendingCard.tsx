import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, AccessibilityInfo, StyleSheet } from 'react-native';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react-native';
import { useDashboardStore } from '../store/dashboard.store';
import { labels } from '../../../shared/constants/labels';
import { dashboardStyles } from '../styles/dashboard.styles';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';

export const HeroSpendingCard: React.FC = () => {
  const { themeColors } = useAppTheme();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number | null>(null);
  const [isReduceMotion, setIsReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setIsReduceMotion);
  }, []);

  const summary = snapshot?.spendingSummary;
  const trend = snapshot?.spendingTrend;

  const currentTotal = summary?.currentMonthTotal || 0;
  const historical = summary?.historicalMonths || [
    { monthLabel: 'Nov', totalAmount: 8500, utilityAmount: 2100, transactionCount: 4 },
    { monthLabel: 'Dec', totalAmount: 11200, utilityAmount: 3400, transactionCount: 7 },
    { monthLabel: 'Jan', totalAmount: 9400, utilityAmount: 1900, transactionCount: 5 },
    { monthLabel: 'Feb', totalAmount: 13500, utilityAmount: 4100, transactionCount: 8 },
    { monthLabel: 'Mar', totalAmount: 10800, utilityAmount: 2900, transactionCount: 6 },
    { monthLabel: 'Apr', totalAmount: currentTotal || 14250, utilityAmount: summary?.utilityTotal || 3959, transactionCount: 9 },
  ];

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
    <View style={dashboardStyles.heroCard}>
      <View style={dashboardStyles.heroGlow} />
      <View style={dashboardStyles.heroGlowSecondary} />

      <View style={dashboardStyles.heroTop}>
        <View style={dashboardStyles.heroLabelRow}>
          <Text style={dashboardStyles.heroLabel}>
            {selectedData ? `${selectedData.monthLabel} Spending` : labels.dashboard.monthlyLabel}
          </Text>
          {trend && (
            <View
              style={[
                dashboardStyles.trendBadge,
                { backgroundColor: trend.isFavorable ? colors.status.success : colors.status.danger },
              ]}
              accessible
              accessibilityLabel={`Spending trend: ${trend.direction} ${trend.percentageChange}% ${trend.comparisonPeriodLabel}`}
            >
              {trend.direction === 'UP' ? (
                <TrendingUp size={12} color="#FFFFFF" strokeWidth={2.5} />
              ) : (
                <TrendingDown size={12} color="#FFFFFF" strokeWidth={2.5} />
              )}
              <Text style={dashboardStyles.trendText}>
                {trend.direction === 'UP' ? '+' : '-'}{trend.percentageChange}%
              </Text>
            </View>
          )}
        </View>

        <View style={dashboardStyles.heroAmountRow}>
          <Text style={dashboardStyles.currencySymbol}>₱</Text>
          <Text style={dashboardStyles.heroAmountText}>{formattedAmount}</Text>
        </View>
      </View>

      {/* Interactive Tooltip Card */}
      {selectedData && (
        <View style={[styles.tooltipCard, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
          <View style={styles.tooltipRow}>
            <Calendar size={14} color="#FFFFFF" />
            <Text style={styles.tooltipMonth}>{selectedData.monthLabel} Summary</Text>
          </View>
          <Text style={styles.tooltipDetail}>
            Utilities: ₱{selectedData.utilityAmount.toLocaleString()} • {selectedData.transactionCount} transactions
          </Text>
        </View>
      )}

      {/* Dynamic HIG Bar Chart */}
      <View style={dashboardStyles.chartRow}>
        {historical.map((m, idx) => {
          const barHeight = Math.max(12, Math.round((m.totalAmount / maxAmount) * 60));
          const isSelected = selectedMonthIndex === idx;
          const isCurrent = idx === historical.length - 1;

          return (
            <TouchableOpacity
              key={m.monthLabel}
              style={dashboardStyles.barCol}
              onPress={() => handleBarPress(idx)}
              activeOpacity={0.8}
              accessible
              accessibilityLabel={`${m.monthLabel} expense: ₱${m.totalAmount.toLocaleString()}`}
            >
              <View
                style={[
                  dashboardStyles.bar,
                  (isCurrent || isSelected) && dashboardStyles.activeBar,
                  { height: barHeight },
                ]}
              />
              <Text style={[dashboardStyles.barLabel, (isCurrent || isSelected) && dashboardStyles.activeBarLabel]}>
                {m.monthLabel}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tooltipCard: {
    padding: spacing.xs + 2,
    borderRadius: radius.md,
    marginVertical: spacing.xs,
    gap: 2,
  },
  tooltipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tooltipMonth: {
    color: '#FFFFFF',
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  tooltipDetail: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 11,
  },
});
