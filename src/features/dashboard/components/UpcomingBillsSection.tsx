import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CategoryIcon } from '../../../shared/ui/CategoryIcon';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { dashboardStyles } from '../styles/dashboard.styles';

const UPCOMING_BILLS = [
  {
    id: '1',
    merchant: 'FIBECO',
    due: 'Due today',
    amount: '₱1,840.00',
    category: 'electricity' as const,
    urgent: true,
  },
  {
    id: '2',
    merchant: 'Bukidnon Water',
    due: 'In 3 days',
    amount: '₱420.00',
    category: 'water' as const,
    urgent: false,
  },
  {
    id: '3',
    merchant: 'PLDT Home',
    due: 'In 7 days',
    amount: '₱1,699.00',
    category: 'internet' as const,
    urgent: false,
  },
];

export const UpcomingBillsSection: React.FC = () => {
  const router = useRouter();

  return (
    <>
      <View style={dashboardStyles.sectionHead}>
        <Text style={dashboardStyles.sectionTitle}>{labels.dashboard.upcomingTitle}</Text>
        <TouchableOpacity style={dashboardStyles.seeAllBtn} onPress={() => router.push('/(tabs)/reminders')}>
          <Text style={dashboardStyles.seeAllLink}>{labels.dashboard.seeAll}</Text>
          <ChevronRight size={14} color={colors.brand.mauve} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={dashboardStyles.billsScrollContent}
      >
        {UPCOMING_BILLS.map((bill) => (
          <View
            key={bill.id}
            style={[dashboardStyles.billChip, bill.urgent && dashboardStyles.billChipUrgent]}
          >
            <View style={dashboardStyles.billTop}>
              <CategoryIcon category={bill.category} />
              {bill.urgent && <View style={[dashboardStyles.dot, dashboardStyles.urgentDot]} />}
            </View>
            <Text style={dashboardStyles.merchantName} numberOfLines={1}>
              {bill.merchant}
            </Text>
            <Text style={[dashboardStyles.dueText, bill.urgent && dashboardStyles.urgentDueText]}>
              {bill.due}
            </Text>
            <Text style={dashboardStyles.billAmount}>{bill.amount}</Text>
          </View>
        ))}
      </ScrollView>
    </>
  );
};
