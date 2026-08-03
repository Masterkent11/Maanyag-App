import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Receipt, Zap } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useExpensesQuery } from '../../expenses/hooks/useExpensesQuery';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export const QuickStatsRow: React.FC = () => {
  const { themeColors } = useAppTheme();
  const { expenses } = useExpensesQuery();

  const utilityTotal = expenses
    .filter((e) => e.isUtility)
    .reduce((sum, e) => sum + e.amount, 0);

  const receiptCount = expenses.length;

  const formatCurrency = (n: number) =>
    `₱${n.toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

  return (
    <View style={styles.row}>
      {/* Utilities Stat */}
      <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
        <View style={[styles.iconWrap, { backgroundColor: '#FEF0EB' }]}>
          <Zap size={18} color={colors.brand.coral} strokeWidth={2.2} />
        </View>
        <Text style={[styles.label, { color: themeColors.subtext }]}>Utilities</Text>
        <Text style={[styles.value, { color: themeColors.text }]}>{formatCurrency(utilityTotal)}</Text>
        <Text style={[styles.sublabel, { color: themeColors.subtext }]}>this month</Text>
      </View>

      {/* Receipts Stat */}
      <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
        <View style={[styles.iconWrap, { backgroundColor: '#F3ECF5' }]}>
          <Receipt size={18} color={colors.brand.mauve} strokeWidth={2.2} />
        </View>
        <Text style={[styles.label, { color: themeColors.subtext }]}>Archived</Text>
        <Text style={[styles.value, { color: themeColors.text }]}>{receiptCount}</Text>
        <Text style={[styles.sublabel, { color: themeColors.subtext }]}>receipts</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
  },
  card: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 2,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: '600',
  },
  value: {
    fontSize: typography.sizes.xl,
    fontWeight: '800',
    marginTop: 2,
  },
  sublabel: {
    fontSize: 11,
    fontWeight: '500',
  },
});
