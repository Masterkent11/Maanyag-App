import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart, AlertCircle } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useDashboardStore } from '../../dashboard/store/dashboard.store';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { CurrencyText } from '../../../shared/ui/CurrencyText';

export const BudgetProgressWidget: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const budget = snapshot?.budgetProgress;

  const monthlyLimit = budget?.totalMonthlyLimit || 15000;
  const currentSpent = budget?.totalSpent || 9450;
  const remaining = budget?.remainingAmount || Math.max(0, monthlyLimit - currentSpent);
  const percentage = budget?.spentPercentage || Math.round((currentSpent / monthlyLimit) * 100);

  const getAlertColor = () => {
    if (percentage >= 90) return colors.status.danger;
    if (percentage >= 75) return colors.status.warning;
    return colors.brand.coral;
  };

  return (
    <View style={[styles.container, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <PieChart size={18} color={colors.brand.plum} />
          <Text style={[styles.title, { color: themeColors.text }]}>Monthly Budget</Text>
        </View>
        <View style={[styles.percentBadge, { backgroundColor: getAlertColor() + '20' }]}>
          <Text style={[styles.percentText, { color: getAlertColor() }]}>{percentage}% spent</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View>
          <Text style={[styles.subText, { color: themeColors.subtext }]}>Remaining Limit</Text>
          <CurrencyText amount={remaining} style={[styles.remainingText, { color: themeColors.text }]} />
        </View>
        <View style={styles.rightStat}>
          <Text style={[styles.subText, { color: themeColors.subtext }]}>Spent / Cap</Text>
          <Text style={[styles.capText, { color: themeColors.subtext }]}>
            ₱{currentSpent.toLocaleString()} / ₱{monthlyLimit.toLocaleString()}
          </Text>
        </View>
      </View>

      <View style={[styles.progressTrack, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F0EDF1' }]}>
        <View
          style={[
            styles.progressBar,
            { width: `${Math.min(percentage, 100)}%`, backgroundColor: getAlertColor() },
          ]}
        />
      </View>

      {percentage >= 75 && (
        <View style={styles.alertNotice}>
          <AlertCircle size={14} color={colors.status.warning} />
          <Text style={[styles.alertNoticeText, { color: themeColors.subtext }]}>
            You have crossed {percentage >= 90 ? '90%' : '75%'} of your monthly spending budget threshold.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    fontSize: typography.sizes.md,
    fontWeight: '700',
  },
  percentBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
  },
  percentText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  subText: {
    fontSize: typography.sizes.xs,
  },
  remainingText: {
    fontSize: typography.sizes.xl,
    fontWeight: '800',
    marginTop: 2,
  },
  rightStat: {
    alignItems: 'flex-end',
  },
  capText: {
    fontSize: typography.sizes.xs,
    fontWeight: '600',
    marginTop: 4,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 4,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  alertNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 2,
  },
  alertNoticeText: {
    fontSize: typography.sizes.xs,
    flex: 1,
  },
});
