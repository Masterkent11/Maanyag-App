import React from 'react';
import { View, Text } from 'react-native';
import { TrendingUp } from 'lucide-react-native';
import { useDashboardStore } from '../store/dashboard.store';
import { labels } from '../../../shared/constants/labels';
import { dashboardStyles } from '../styles/dashboard.styles';

const MONTHS = [
  { label: 'Nob', height: 22 },
  { label: 'Dis', height: 40 },
  { label: 'Ene', height: 16 },
  { label: 'Peb', height: 46 },
  { label: 'Mar', height: 26 },
  { label: 'Abr', height: 60, active: true },
];

export const HeroSpendingCard: React.FC = () => {
  const monthlyTotal = useDashboardStore((s) => s.monthlyTotal);

  const formattedAmount = monthlyTotal.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <View style={dashboardStyles.heroCard}>
      <View style={dashboardStyles.heroGlow} />
      <View style={dashboardStyles.heroGlowSecondary} />

      <View style={dashboardStyles.heroTop}>
        <View style={dashboardStyles.heroLabelRow}>
          <Text style={dashboardStyles.heroLabel}>{labels.dashboard.monthlyLabel}</Text>
          <View style={dashboardStyles.trendBadge}>
            <TrendingUp size={12} color="#FFFFFF" strokeWidth={2.5} />
            <Text style={dashboardStyles.trendText}>+12%</Text>
          </View>
        </View>
        <View style={dashboardStyles.heroAmountRow}>
          <Text style={dashboardStyles.currencySymbol}>₱</Text>
          <Text style={dashboardStyles.heroAmountText}>{formattedAmount}</Text>
        </View>
      </View>

      <View style={dashboardStyles.chartRow}>
        {MONTHS.map((month) => (
          <View key={month.label} style={dashboardStyles.barCol}>
            <View
              style={[
                dashboardStyles.bar,
                month.active && dashboardStyles.activeBar,
                { height: month.height },
              ]}
            />
            <Text style={[dashboardStyles.barLabel, month.active && dashboardStyles.activeBarLabel]}>
              {month.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
