import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { BillReminderItem } from '../store/reminder.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

export type ReminderFilterTab = 'ALL' | 'UPCOMING' | 'OVERDUE' | 'PAID';

interface ReminderFilterTabsProps {
  activeTab: ReminderFilterTab;
  onSelectTab: (tab: ReminderFilterTab) => void;
  reminders: BillReminderItem[];
}

export const ReminderFilterTabs: React.FC<ReminderFilterTabsProps> = ({
  activeTab,
  onSelectTab,
  reminders,
}) => {
  const { themeColors, isDark } = useAppTheme();

  const counts = {
    ALL: reminders.length,
    UPCOMING: reminders.filter((r) => !r.paid && r.daysRemaining >= 0).length,
    OVERDUE: reminders.filter((r) => !r.paid && r.daysRemaining < 0).length,
    PAID: reminders.filter((r) => r.paid).length,
  };

  const tabs: { key: ReminderFilterTab; label: string }[] = [
    { key: 'ALL', label: `All (${counts.ALL})` },
    { key: 'UPCOMING', label: `Upcoming (${counts.UPCOMING})` },
    { key: 'OVERDUE', label: `Overdue (${counts.OVERDUE})` },
    { key: 'PAID', label: `Paid (${counts.PAID})` },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scrollWrapper}
      contentContainerStyle={styles.chipsScroll}
    >
      {tabs.map((t) => {
        const isActive = activeTab === t.key;
        return (
          <TouchableOpacity
            key={t.key}
            onPress={() => onSelectTab(t.key)}
            activeOpacity={0.75}
            style={[
              styles.chip,
              isActive
                ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                : {
                    backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F0EDF4',
                    borderColor: 'transparent',
                  },
            ]}
          >
            <Text style={[styles.chipText, { color: isActive ? '#FFFFFF' : themeColors.text }]}>
              {t.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollWrapper: {
    flexGrow: 0,
    height: 42,
    marginVertical: 4,
  },
  chipsScroll: {
    paddingHorizontal: spacing.md,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
