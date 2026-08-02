import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CategoryIcon, BillCategory } from '../../../shared/ui/CategoryIcon';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { dashboardStyles } from '../styles/dashboard.styles';
import { useDashboardStore } from '../store/dashboard.store';

export const UpcomingBillsSection: React.FC = () => {
  const router = useRouter();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const bills = snapshot?.upcomingBills || [
    { id: '1', merchantName: 'FIBECO', amount: 1840, status: 'DUE_TODAY', categoryKey: 'electricity', isUrgent: true },
    { id: '2', merchantName: 'Bukidnon Water', amount: 420, status: 'UPCOMING', categoryKey: 'water', isUrgent: false },
    { id: '3', merchantName: 'PLDT Home', amount: 1699, status: 'UPCOMING', categoryKey: 'internet', isUrgent: false },
  ];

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
        {bills.map((bill) => (
          <View
            key={bill.id}
            style={[dashboardStyles.billChip, bill.isUrgent && dashboardStyles.billChipUrgent]}
          >
            <View style={dashboardStyles.billTop}>
              <CategoryIcon category={(bill.categoryKey as BillCategory) || 'general'} />
              {bill.isUrgent && <View style={[dashboardStyles.dot, dashboardStyles.urgentDot]} />}
            </View>
            <Text style={dashboardStyles.merchantName} numberOfLines={1}>
              {bill.merchantName}
            </Text>
            <Text style={[dashboardStyles.dueText, bill.isUrgent && dashboardStyles.urgentDueText]}>
              {bill.status === 'DUE_TODAY' ? 'Due today' : bill.status === 'OVERDUE' ? 'Overdue' : 'Upcoming'}
            </Text>
            <Text style={dashboardStyles.billAmount}>₱{bill.amount.toLocaleString()}</Text>
          </View>
        ))}
      </ScrollView>
    </>
  );
};
