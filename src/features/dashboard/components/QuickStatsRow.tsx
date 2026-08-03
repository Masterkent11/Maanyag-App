import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Receipt, Zap, Radio, PiggyBank } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useExpensesQuery } from '../../expenses/hooks/useExpensesQuery';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

export const QuickStatsRow: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const { expenses } = useExpensesQuery();

  const utilityTotal = expenses
    .filter((e) => e.isUtility)
    .reduce((sum, e) => sum + e.amount, 0);

  const receiptCount = expenses.length;

  const formatCurrency = (n: number) =>
    `₱${n.toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  const stats = [
    {
      id: 'utility',
      Icon: Zap,
      color: colors.status.warning,
      bg: 'rgba(254, 240, 235, 0.8)',
      label: 'Utilities',
      value: formatCurrency(utilityTotal),
      sub: 'this month',
    },
    {
      id: 'archived',
      Icon: Receipt,
      color: colors.brand.mauve,
      bg: 'rgba(243, 236, 245, 0.8)',
      label: 'Archived',
      value: `${receiptCount}`,
      sub: 'receipts',
    },
    {
      id: 'bulletins',
      Icon: Radio,
      color: colors.brand.coral,
      bg: 'rgba(255, 240, 234, 0.8)',
      label: 'Bulletins',
      value: '3 Live',
      sub: 'advisories',
    },
    {
      id: 'budget',
      Icon: PiggyBank,
      color: colors.status.success,
      bg: 'rgba(234, 250, 241, 0.8)',
      label: 'Budget',
      value: '₱5,000',
      sub: 'monthly limit',
    },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {stats.map((item) => {
        const ItemIcon = item.Icon;
        return (
          <View
            key={item.id}
            style={[
              styles.card,
              {
                backgroundColor: isDark ? themeColors.card : '#FFFFFF',
                borderColor: themeColors.border,
              },
            ]}
          >
            <View
              style={[
                styles.iconWrap,
                { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : item.bg },
              ]}
            >
              <ItemIcon size={16} color={item.color} strokeWidth={2.2} />
            </View>

            <View style={styles.textGroup}>
              <Text style={[styles.label, { color: themeColors.subtext }]}>{item.label}</Text>
              <Text style={[styles.value, { color: themeColors.text }]}>{item.value}</Text>
              <Text style={[styles.sublabel, { color: themeColors.subtext }]}>{item.sub}</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
    paddingVertical: 4,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 142,
    padding: 10,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 8,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textGroup: {
    flex: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
  },
  value: {
    fontSize: 14,
    fontWeight: '800',
    marginTop: 1,
  },
  sublabel: {
    fontSize: 9,
    fontWeight: '500',
  },
});
