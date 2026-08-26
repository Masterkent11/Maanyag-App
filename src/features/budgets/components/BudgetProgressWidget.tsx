import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { PieChart, Plus } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useDashboardStore } from '../../dashboard/store/dashboard.store';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export const BudgetProgressWidget: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const router = useRouter();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const budget = snapshot?.budgetProgress;
  const monthlyLimit = budget?.totalMonthlyLimit ?? 0;
  const currentSpent = budget?.totalSpent ?? 0;
  const remaining = budget?.remainingAmount ?? 0;
  const percentage = budget?.spentPercentage ?? 0;

  const noBudgetConfigured = monthlyLimit === 0;

  const getAlertColor = () => {
    if (percentage >= 90) return colors.status.danger;
    if (percentage >= 75) return colors.status.warning;
    return colors.brand.coral;
  };

  const formatCurrency = (n: number) =>
    n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <View style={[styles.container, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <PieChart size={18} color={colors.brand.plum} />
          <Text style={[styles.title, { color: themeColors.text }]}>Monthly Budget</Text>
        </View>
        {!noBudgetConfigured && (
          <View style={[styles.percentBadge, { backgroundColor: getAlertColor() + '20' }]}>
            <Text style={[styles.percentText, { color: getAlertColor() }]}>{percentage}% spent</Text>
          </View>
        )}
      </View>

      {noBudgetConfigured ? (
        /* No Budget Configured State */
        <View style={styles.noBudgetWrap}>
          <Text style={[styles.noBudgetText, { color: themeColors.subtext }]}>
            No monthly budget configured yet.
          </Text>
          <TouchableOpacity
            style={[styles.setBudgetBtn, { borderColor: colors.brand.coral }]}
            onPress={() => router.push('/(tabs)/expenses')}
            activeOpacity={0.7}
          >
            <Plus size={14} color={colors.brand.coral} />
            <Text style={styles.setBudgetBtnText}>Set Monthly Budget</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Active Budget State */
        <>
          <View style={styles.statsRow}>
            <View style={styles.statBlock}>
              <Text style={[styles.statLabel, { color: themeColors.subtext }]}>Remaining</Text>
              <Text style={[styles.statValue, { color: themeColors.text }]}>₱{formatCurrency(remaining)}</Text>
            </View>
            <View style={styles.statBlock}>
              <Text style={[styles.statLabel, { color: themeColors.subtext }]}>Spent</Text>
              <Text style={[styles.statValue, { color: themeColors.text }]}>₱{formatCurrency(currentSpent)}</Text>
            </View>
            <View style={styles.statBlock}>
              <Text style={[styles.statLabel, { color: themeColors.subtext }]}>Monthly Limit</Text>
              <Text style={[styles.statValue, { color: themeColors.text }]}>₱{formatCurrency(monthlyLimit)}</Text>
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
        </>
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
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  percentText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBlock: {
    flex: 1,
    gap: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  statValue: {
    fontSize: typography.sizes.sm,
    fontWeight: '800',
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  noBudgetWrap: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  noBudgetText: {
    fontSize: typography.sizes.xs,
    textAlign: 'center',
  },
  setBudgetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  setBudgetBtnText: {
    color: colors.brand.coral,
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
});
