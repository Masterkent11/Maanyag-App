import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { PieChart, Plus } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useDashboardStore } from '../../dashboard/store/dashboard.store';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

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
    return themeColors.accent;
  };

  const formatCurrency = (n: number) =>
    n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  if (noBudgetConfigured) {
    return (
      <View
        style={[
          styles.compactContainer,
          {
            backgroundColor: isDark ? themeColors.card : '#FFFFFF',
            borderColor: themeColors.border,
          },
        ]}
      >
        <View style={styles.compactLeft}>
          <View style={[styles.iconWrap, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}>
            <PieChart size={18} color={themeColors.primary} />
          </View>
          <View style={styles.compactTextGroup}>
            <Text style={[styles.compactTitle, { color: themeColors.text }]}>Monthly Budget</Text>
            <Text style={[styles.compactSub, { color: themeColors.subtext }]}>No budget configured yet</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.setBudgetBtn, { borderColor: themeColors.accent }]}
          onPress={() => router.push('/(tabs)/expenses')}
          activeOpacity={0.75}
        >
          <Plus size={12} color={themeColors.accent} />
          <Text style={[styles.setBudgetBtnText, { color: themeColors.accent }]}>Set Budget</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <PieChart size={18} color={themeColors.primary} />
          <Text style={[styles.title, { color: themeColors.text }]}>Monthly Budget</Text>
        </View>
        <View style={[styles.percentBadge, { backgroundColor: getAlertColor() + '20' }]}>
          <Text style={[styles.percentText, { color: getAlertColor() }]}>{percentage}% spent</Text>
        </View>
      </View>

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
    </View>
  );
};

const styles = StyleSheet.create({
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.md,
    marginVertical: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  compactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactTextGroup: {
    gap: 1,
  },
  compactTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  compactSub: {
    fontSize: 11,
    fontWeight: '500',
  },
  setBudgetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  setBudgetBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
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
    fontSize: 14,
    fontWeight: '700',
  },
  percentBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  percentText: {
    fontSize: 11,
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
    fontSize: 13,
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
});
