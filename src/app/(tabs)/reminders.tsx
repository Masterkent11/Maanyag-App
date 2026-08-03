import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRemindersQuery } from '../../features/reminders/hooks/useRemindersQuery';
import { ReminderHeader } from '../../features/reminders/components/ReminderHeader';
import { ReminderSummaryHeader } from '../../features/reminders/components/ReminderSummaryHeader';
import { ReminderFilterTabs, ReminderFilterTab } from '../../features/reminders/components/ReminderFilterTabs';
import { ReminderList } from '../../features/reminders/components/ReminderList';
import { ReminderModal } from '../../features/reminders/components/ReminderModal';
import { useReminderStore } from '../../features/reminders/store/reminder.store';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { reminderStyles } from '../../features/reminders/styles/reminder.styles';

export default function RemindersScreen() {
  const { themeColors } = useAppTheme();
  const { reminders } = useRemindersQuery();
  const openReminderModal = useReminderStore((s) => s.openReminderModal);
  const [activeTab, setActiveTab] = useState<ReminderFilterTab>('ALL');

  return (
    <SafeAreaView style={[reminderStyles.container, { backgroundColor: themeColors.background }]}>
      {/* Top Header with integrated +Add CTA & Bell indicator */}
      <ReminderHeader onAddPress={() => openReminderModal()} />

      {/* Sleek Compact Summary Strip */}
      <ReminderSummaryHeader reminders={reminders} />

      {/* Horizontal Status Filter Chips */}
      <ReminderFilterTabs activeTab={activeTab} onSelectTab={setActiveTab} reminders={reminders} />

      {/* Scannable Reminders List or Compact Empty State */}
      <ReminderList data={reminders} activeTab={activeTab} />

      <ReminderModal />
    </SafeAreaView>
  );
}
