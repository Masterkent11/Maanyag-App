import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { ChevronRight, CalendarClock } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CategoryIcon, BillCategory } from '../../../shared/ui/CategoryIcon';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { useLabels } from '../../../shared/constants/labels';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { dashboardStyles } from '../styles/dashboard.styles';
import { useDashboardStore } from '../store/dashboard.store';

export const UpcomingBillsSection: React.FC = () => {
  const router = useRouter();
  const labels = useLabels();
  const { themeColors } = useAppTheme();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const bills = snapshot?.upcomingBills || [];

  return (
    <>
      <View style={dashboardStyles.sectionHead}>
        <Text style={[dashboardStyles.sectionTitle, { color: themeColors.text }]}>
          {labels.dashboard.upcomingTitle}
        </Text>
        <TouchableOpacity style={dashboardStyles.seeAllBtn} onPress={() => router.push('/(tabs)/reminders')}>
          <Text style={[dashboardStyles.seeAllLink, { color: themeColors.accent }]}>{labels.dashboard.seeAll}</Text>
          <ChevronRight size={14} color={themeColors.accent} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      {bills.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="No upcoming bill reminders"
          subtitle="Scan a receipt or add a reminder to track upcoming due dates."
        />
      ) : (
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
      )}
    </>
  );
};
