import React from 'react';
import { FlatList } from 'react-native';
import { BillReminderItem } from '../store/reminder.store';
import { ReminderCard } from './ReminderCard';
import { ReminderEmptyState } from './ReminderEmptyState';
import { ReminderFilterTab } from './ReminderFilterTabs';
import { reminderStyles } from '../styles/reminder.styles';

interface ReminderListProps {
  data: BillReminderItem[];
  activeTab: ReminderFilterTab;
}

export const ReminderList: React.FC<ReminderListProps> = ({ data, activeTab }) => {
  const filteredData = data.filter((item) => {
    if (activeTab === 'UPCOMING') return !item.paid && item.daysRemaining >= 0;
    if (activeTab === 'OVERDUE') return !item.paid && item.daysRemaining < 0;
    if (activeTab === 'PAID') return item.paid;
    return true;
  });

  if (filteredData.length === 0) {
    return <ReminderEmptyState />;
  }

  return (
    <FlatList
      data={filteredData}
      keyExtractor={(item) => item.id}
      contentContainerStyle={reminderStyles.list}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <ReminderCard item={item} />}
    />
  );
};
