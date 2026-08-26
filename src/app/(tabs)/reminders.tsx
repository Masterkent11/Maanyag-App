import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';
import { useRemindersQuery } from '../../features/reminders/hooks/useRemindersQuery';
import { ReminderHeader } from '../../features/reminders/components/ReminderHeader';
import { ReminderSummaryHeader } from '../../features/reminders/components/ReminderSummaryHeader';
import { ReminderFilterTabs, ReminderFilterTab } from '../../features/reminders/components/ReminderFilterTabs';
import { ReminderList } from '../../features/reminders/components/ReminderList';
import { ReminderModal } from '../../features/reminders/components/ReminderModal';
import { useReminderStore } from '../../features/reminders/store/reminder.store';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { colors } from '../../shared/theme/colors';
import { radius } from '../../shared/theme/radius';
import { spacing } from '../../shared/theme/spacing';
import { typography } from '../../shared/theme/typography';
import { reminderStyles } from '../../features/reminders/styles/reminder.styles';

export default function RemindersScreen() {
  const { themeColors } = useAppTheme();
  const { reminders } = useRemindersQuery();
  const openReminderModal = useReminderStore((s) => s.openReminderModal);
  const [activeTab, setActiveTab] = useState<ReminderFilterTab>('ALL');

  return (
    <SafeAreaView style={[reminderStyles.container, { backgroundColor: themeColors.background }]}>
      <ReminderHeader />

      {/* Things 3 / Linear Inspired Summary Header Card */}
      <ReminderSummaryHeader reminders={reminders} />

      {/* Primary Full-Width CTA */}
      <View style={styles.primaryCtaRow}>
        <TouchableOpacity
          onPress={() => openReminderModal()}
          style={[styles.primaryCtaBtn, { backgroundColor: colors.brand.plum }]}
          activeOpacity={0.8}
        >
          <Plus size={18} color="#FFFFFF" strokeWidth={2.5} />
          <Text style={styles.primaryCtaText}>Add Bill Reminder</Text>
        </TouchableOpacity>
      </View>

      {/* Segmented Status Filter Tabs */}
      <ReminderFilterTabs activeTab={activeTab} onSelectTab={setActiveTab} reminders={reminders} />

      {/* Scannable Reminders List */}
      <ReminderList data={reminders} activeTab={activeTab} />

      <ReminderModal />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  primaryCtaRow: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
  },
  primaryCtaBtn: {
    height: 46,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    elevation: 2,
    shadowColor: colors.brand.plum,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  primaryCtaText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.sm,
    fontWeight: '700',
  },
});
