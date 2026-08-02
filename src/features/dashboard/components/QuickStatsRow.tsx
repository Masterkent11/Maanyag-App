import React from 'react';
import { View, Text } from 'react-native';
import { Receipt, Zap } from 'lucide-react-native';
import { useDashboardStore } from '../store/dashboard.store';
import { colors } from '../../../shared/theme/colors';
import { dashboardStyles } from '../styles/dashboard.styles';

export const QuickStatsRow: React.FC = () => {
  const utilityTotal = useDashboardStore((s) => s.utilityTotal);
  const receiptCount = useDashboardStore((s) => s.receiptCount);

  const formatCurrency = (amount: number) =>
    amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <View style={dashboardStyles.statsRow}>
      <View style={dashboardStyles.statCard}>
        <View style={[dashboardStyles.statIconWrap, { backgroundColor: '#FEF0EB' }]}>
          <Zap size={18} color={colors.brand.coral} strokeWidth={2.2} />
        </View>
        <Text style={dashboardStyles.statLabel}>Utilities</Text>
        <Text style={dashboardStyles.statValue}>₱{formatCurrency(utilityTotal)}</Text>
      </View>

      <View style={dashboardStyles.statCard}>
        <View style={[dashboardStyles.statIconWrap, { backgroundColor: '#F3ECF5' }]}>
          <Receipt size={18} color={colors.brand.mauve} strokeWidth={2.2} />
        </View>
        <Text style={dashboardStyles.statLabel}>Resibo</Text>
        <Text style={dashboardStyles.statValue}>{receiptCount} naka-archive</Text>
      </View>
    </View>
  );
};
