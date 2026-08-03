import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Download, FileText, TrendingUp } from 'lucide-react-native';
import { Expense } from '../../expenses/domain/Expense';
import { Timeframe } from '../domain/AnalyticsSummary';
import { useAnalytics } from '../hooks/useAnalytics';
import { useChartData } from '../hooks/useChartData';
import { SpendingTrendChart } from './SpendingTrendChart';
import { ExportService } from '../services/ExportService';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { CurrencyText } from '../../../shared/ui/CurrencyText';

type PeriodType = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';

export const AnalyticsSection: React.FC<{ expenses: Expense[] }> = ({ expenses }) => {
  const { themeColors, isDark } = useAppTheme();
  const [period, setPeriod] = useState<PeriodType>('Monthly');

  // Convert PeriodType to domain Timeframe
  const timeframeMap: Record<PeriodType, Timeframe> = {
    Daily: 'Day',
    Weekly: 'Week',
    Monthly: 'Month',
    Yearly: 'Year',
  };

  const currentFrame = timeframeMap[period];

  // Application hooks
  const { summary } = useAnalytics(expenses, currentFrame);
  const chartDataset = useChartData(summary);

  const handleExportCSV = async () => {
    try {
      const filePath = await ExportService.exportToCSV(expenses);
      Alert.alert('CSV Exported', `Report exported to:\n${filePath}`);
    } catch (err: any) {
      Alert.alert('Export Failed', err.message || 'Could not export CSV.');
    }
  };

  const handleExportPDF = async () => {
    try {
      const html = ExportService.generatePDFHTML(expenses, summary.totalSpent);
      Alert.alert('PDF Report Ready', 'Generated PDF report payload for sharing/printing.');
    } catch (err: any) {
      Alert.alert('PDF Export Failed', err.message || 'Could not export PDF.');
    }
  };

  return (
    <View style={styles.container}>
      {/* 1. Time Period Selector: Daily | Weekly | Monthly | Yearly */}
      <View style={[styles.periodRow, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F0EDF1' }]}>
        {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as PeriodType[]).map((p) => {
          const isActive = period === p;
          return (
            <TouchableOpacity
              key={p}
              onPress={() => setPeriod(p)}
              style={[
                styles.periodBtn,
                isActive && { backgroundColor: colors.brand.plum },
              ]}
              activeOpacity={0.8}
            >
              <Text style={[styles.periodText, { color: isActive ? '#FFFFFF' : themeColors.subtext }]}>{p}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 2. Hero Total Spending Card */}
      <View style={[styles.heroCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
        <View style={styles.heroRow}>
          <View>
            <Text style={[styles.heroSub, { color: themeColors.subtext }]}>{period} Spending Total</Text>
            <CurrencyText amount={summary.totalSpent} style={[styles.heroAmount, { color: themeColors.text }]} />
          </View>
          <View style={styles.exportGroup}>
            <TouchableOpacity onPress={handleExportCSV} style={styles.iconBtn} activeOpacity={0.7}>
              <Download size={18} color={colors.brand.coral} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleExportPDF} style={styles.iconBtn} activeOpacity={0.7}>
              <FileText size={18} color={colors.brand.plum} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.trendInfo}>
          <TrendingUp size={14} color={colors.brand.coral} />
          <Text style={[styles.trendText, { color: themeColors.subtext }]}>
            Highest expense logged: {summary.highestExpense ? `${summary.highestExpense.title} (₱${summary.highestExpense.amount.toLocaleString()})` : 'None'}
          </Text>
        </View>
      </View>

      {/* 3. Modernized Wagmi Animated Spending Trend Line / Bar / Pie Chart */}
      <SpendingTrendChart
        data={chartDataset}
        labels={summary.trendPoints.map((p) => p.label)}
        categories={summary.topCategories}
      />

      {/* 4. Category Breakdown */}
      <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Category Breakdown</Text>
      <View style={styles.breakdownWrap}>
        {summary.topCategories.length === 0 ? (
          <Text style={{ color: themeColors.subtext, fontSize: typography.sizes.xs }}>No spending records for this period.</Text>
        ) : (
          summary.topCategories.map((item) => (
            <View key={item.category} style={[styles.catCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
              <View style={styles.catHeader}>
                <Text style={[styles.catName, { color: themeColors.text }]}>{item.category}</Text>
                <Text style={[styles.catAmt, { color: themeColors.text }]}>₱{item.amount.toLocaleString()}</Text>
              </View>
              <View style={[styles.track, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F0EDF1' }]}>
                <View style={[styles.bar, { width: `${item.percentage}%`, backgroundColor: colors.brand.coral }]} />
              </View>
              <Text style={[styles.percentLabel, { color: themeColors.subtext }]}>{item.percentage}% of total spending</Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  periodRow: {
    flexDirection: 'row',
    borderRadius: radius.md,
    padding: 4,
    gap: 4,
  },
  periodBtn: {
    flex: 1,
    paddingVertical: spacing.xs,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  periodText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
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
    fontSize: typography.sizes.xs,
  },
  heroAmount: {
    fontSize: typography.sizes.xxl,
    fontWeight: '800',
    marginTop: 2,
  },
  exportGroup: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.brand.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  trendText: {
    fontSize: typography.sizes.xs,
    flex: 1,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  breakdownWrap: {
    gap: spacing.xs,
  },
  catCard: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.xxs,
  },
  catHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  catName: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  catAmt: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 4,
  },
  bar: {
    height: '100%',
    borderRadius: 3,
  },
  percentLabel: {
    fontSize: 10,
    marginTop: 2,
  },
});
