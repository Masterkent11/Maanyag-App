import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CategoryIcon, BillCategory } from '../../../shared/ui/CategoryIcon';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { dashboardStyles } from '../styles/dashboard.styles';
import { useDashboardStore } from '../store/dashboard.store';

export const RecentReceiptsList: React.FC = () => {
  const router = useRouter();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const receipts = snapshot?.recentReceipts || [
    { id: '1', merchant: 'FIBECO', category: 'electricity', amount: 1840, date: new Date(), referenceNumber: 'Ref 00219-4471' },
    { id: '2', merchant: 'Globe Telecom', category: 'internet', amount: 1299, date: new Date(), referenceNumber: 'Ref GB-88291' },
    { id: '3', merchant: 'Bukidnon Water District', category: 'water', amount: 420, date: new Date(Date.now() - 86400000), referenceNumber: 'Ref BWD-10432' },
  ];

  return (
    <>
      <View style={dashboardStyles.sectionHead}>
        <Text style={dashboardStyles.sectionTitle}>{labels.dashboard.recentReceiptsTitle}</Text>
        <TouchableOpacity style={dashboardStyles.seeAllBtn} onPress={() => router.push('/(tabs)/vault')}>
          <Text style={dashboardStyles.seeAllLink}>{labels.dashboard.vaultLink}</Text>
          <ChevronRight size={14} color={colors.brand.mauve} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      <View style={dashboardStyles.listWrap}>
        {receipts.map((item) => (
          <TouchableOpacity key={item.id} style={dashboardStyles.listRow} activeOpacity={0.7} onPress={() => router.push('/(tabs)/vault')}>
            <CategoryIcon category={item.category} />
            <View style={dashboardStyles.rowMid}>
              <Text style={dashboardStyles.mName}>{item.merchant}</Text>
              <Text style={dashboardStyles.mCat}>{item.category}</Text>
            </View>
            <View style={dashboardStyles.rowRight}>
              <Text style={dashboardStyles.rowAmt}>− ₱{item.amount.toLocaleString()}</Text>
              <Text style={dashboardStyles.rowRef}>{item.referenceNumber}</Text>
            </View>
            <ChevronRight size={16} color={colors.neutral.gray} strokeWidth={2} />
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
};
