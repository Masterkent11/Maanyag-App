import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CategoryIcon, BillCategory } from '../../../shared/ui/CategoryIcon';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { dashboardStyles } from '../styles/dashboard.styles';

type ReceiptItem = {
  id: string;
  merchant: string;
  category: string;
  categoryKey: BillCategory;
  amount: string;
  ref: string;
};

const RECEIPTS: { group: string; items: ReceiptItem[] }[] = [
  {
    group: labels.dashboard.todayGroup,
    items: [
      {
        id: '1',
        merchant: 'FIBECO',
        category: 'Kuryente',
        categoryKey: 'electricity',
        amount: '− ₱1,840.00',
        ref: 'Ref 00219-4471',
      },
      {
        id: '2',
        merchant: 'Globe Telecom',
        category: 'Internet',
        categoryKey: 'internet',
        amount: '− ₱1,299.00',
        ref: 'Ref GB-88291',
      },
    ],
  },
  {
    group: labels.dashboard.yesterdayGroup,
    items: [
      {
        id: '3',
        merchant: 'Bukidnon Water District',
        category: 'Tubig',
        categoryKey: 'water',
        amount: '− ₱420.00',
        ref: 'Ref BWD-10432',
      },
    ],
  },
];

export const RecentReceiptsList: React.FC = () => {
  const router = useRouter();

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
        {RECEIPTS.map((group) => (
          <View key={group.group}>
            <Text style={dashboardStyles.dayLabel}>{group.group}</Text>
            {group.items.map((item) => (
              <TouchableOpacity key={item.id} style={dashboardStyles.listRow} activeOpacity={0.7}>
                <CategoryIcon category={item.categoryKey} />
                <View style={dashboardStyles.rowMid}>
                  <Text style={dashboardStyles.mName}>{item.merchant}</Text>
                  <Text style={dashboardStyles.mCat}>{item.category}</Text>
                </View>
                <View style={dashboardStyles.rowRight}>
                  <Text style={dashboardStyles.rowAmt}>{item.amount}</Text>
                  <Text style={dashboardStyles.rowRef}>{item.ref}</Text>
                </View>
                <ChevronRight size={16} color={colors.neutral.gray} strokeWidth={2} />
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </>
  );
};
