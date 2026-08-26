import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight, Receipt } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CategoryIcon } from '../../../shared/ui/CategoryIcon';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { dashboardStyles } from '../styles/dashboard.styles';
import { useDashboardStore } from '../store/dashboard.store';

export const RecentReceiptsList: React.FC = () => {
  const router = useRouter();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const receipts = snapshot?.recentReceipts || [];

  return (
    <>
      <View style={dashboardStyles.sectionHead}>
        <Text style={dashboardStyles.sectionTitle}>{labels.dashboard.recentReceiptsTitle}</Text>
        <TouchableOpacity style={dashboardStyles.seeAllBtn} onPress={() => router.push('/(tabs)/vault')}>
          <Text style={dashboardStyles.seeAllLink}>{labels.dashboard.vaultLink}</Text>
          <ChevronRight size={14} color={colors.brand.mauve} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      {receipts.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No archived receipts yet"
          subtitle="Scan your first receipt to start building your spending history."
        />
      ) : (
        <View style={dashboardStyles.listWrap}>
          {receipts.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={dashboardStyles.listRow}
              activeOpacity={0.7}
              onPress={() => router.push('/(tabs)/vault')}
            >
              <CategoryIcon category={item.category as any} />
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
      )}
    </>
  );
};
