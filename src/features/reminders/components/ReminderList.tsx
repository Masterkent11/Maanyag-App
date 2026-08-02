import React from 'react';
import { FlatList } from 'react-native';
import { CalendarClock } from 'lucide-react-native';
import { BillReminderItem } from '../store/reminder.store';
import { ReminderCard } from './ReminderCard';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { reminderStyles } from '../styles/reminder.styles';

interface ReminderListProps {
  data: BillReminderItem[];
}

export const ReminderList: React.FC<ReminderListProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <EmptyState
        icon={CalendarClock}
        title="Walang bill reminders"
        subtitle="Mag-scan ng resibo para auto-detect ang due dates."
      />
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={reminderStyles.list}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <ReminderCard item={item} />}
    />
  );
};
