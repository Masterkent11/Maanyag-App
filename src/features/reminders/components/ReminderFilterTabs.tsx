import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BillReminderItem } from '../store/reminder.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export type ReminderFilterTab = 'ALL' | 'UPCOMING' | 'OVERDUE' | 'PAID';

interface ReminderFilterTabsProps {
  activeTab: ReminderFilterTab;
  onSelectTab: (tab: ReminderFilterTab) => void;
  reminders: BillReminderItem[];
}

export const ReminderFilterTabs: React.FC<ReminderFilterTabsProps> = ({ activeTab, onSelectTab, reminders }) => {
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
    <View style={styles.container}>
      {tabs.map((t) => {
        const isActive = activeTab === t.key;
        return (
          <TouchableOpacity
            key={t.key}
            onPress={() => onSelectTab(t.key)}
            activeOpacity={0.8}
            style={[
              styles.tabBtn,
              {
                backgroundColor: isActive
                  ? colors.brand.plum
                  : isDark
                  ? 'rgba(255,255,255,0.06)'
                  : '#F0EDF1',
              },
            ]}
          >
            <Text
              style={[
                styles.tabLabel,
                { color: isActive ? '#FFFFFF' : themeColors.subtext },
              ]}
            >
              {t.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    gap: spacing.xs,
  },
  tabBtn: {
    flex: 1,
    height: 36,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});
