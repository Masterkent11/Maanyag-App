import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Download, FileText, TrendingUp } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

interface AnalyticsHeroCardProps {
  period: string;
  totalSpent: number;
  highestExpense: { title: string; amount: number } | null;
  onExportCSV: () => void;
  onExportPDF: () => void;
}

export const AnalyticsHeroCard: React.FC<AnalyticsHeroCardProps> = ({
  period,
  totalSpent,
  highestExpense,
  onExportCSV,
  onExportPDF,
}) => {
  const { themeColors, isDark } = useAppTheme();

  const formattedAmount = totalSpent.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <View
      style={[
        styles.heroCard,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: themeColors.border,
        },
      ]}
    >
      <View style={styles.heroRow}>
        <View>
          <Text style={[styles.heroSub, { color: themeColors.subtext }]}>
            {period} Spending Total
          </Text>
          <View style={styles.amountRow}>
            <Text style={[styles.currencySymbol, { color: themeColors.text }]}>₱</Text>
            <Text style={[styles.heroAmount, { color: themeColors.text }]}>{formattedAmount}</Text>
          </View>
        </View>

        <View style={styles.exportGroup}>
          <TouchableOpacity
            onPress={onExportCSV}
            style={[styles.iconBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#FEF0EB' }]}
            activeOpacity={0.7}
          >
            <Download size={16} color={themeColors.accent} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onExportPDF}
            style={[styles.iconBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F3ECF5' }]}
            activeOpacity={0.7}
          >
            <FileText size={16} color={themeColors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {highestExpense && (
        <View style={styles.trendInfo}>
          <TrendingUp size={13} color={themeColors.accent} />
          <Text style={[styles.trendText, { color: themeColors.subtext }]} numberOfLines={1}>
            Highest expense logged: {highestExpense.title} (₱{highestExpense.amount.toLocaleString()})
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  heroCard: {
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.xs,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroSub: {
    fontSize: 11,
    fontWeight: '600',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
    marginTop: 2,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '800',
  },
  heroAmount: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  exportGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(150, 150, 150, 0.15)',
  },
  trendText: {
    fontSize: 11,
    fontWeight: '500',
  },
});
