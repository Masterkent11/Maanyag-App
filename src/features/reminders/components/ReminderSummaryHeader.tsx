import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CalendarClock } from 'lucide-react-native';
import { BillReminderItem } from '../store/reminder.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

interface ReminderSummaryHeaderProps {
  reminders: BillReminderItem[];
}

export const ReminderSummaryHeader: React.FC<ReminderSummaryHeaderProps> = ({ reminders }) => {
  const { themeColors, isDark } = useAppTheme();

  const unpaid = reminders.filter((r) => !r.paid);
  const totalUpcoming = unpaid.reduce((sum, r) => sum + r.amount, 0);

  const sortedUnpaid = [...unpaid].sort((a, b) => a.daysRemaining - b.daysRemaining);
  const nextDue = sortedUnpaid[0];

  const getNextDueText = () => {
    if (!nextDue) return 'No upcoming bills due';
    if (nextDue.daysRemaining < 0) return `Overdue: ${nextDue.billerName}`;
    if (nextDue.daysRemaining === 0) return `Due today: ${nextDue.billerName}`;
    return `Next: ${nextDue.billerName} in ${nextDue.daysRemaining}d`;
  };

  const formattedAmount = `₱${totalUpcoming.toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: themeColors.border,
        },
      ]}
    >
      <View style={styles.leftCol}>
        <Text style={[styles.label, { color: themeColors.subtext }]}>Upcoming Bills Total</Text>
        <Text style={[styles.totalAmount, { color: themeColors.text }]}>{formattedAmount}</Text>
      </View>

      <View style={styles.rightCol}>
        <View style={[styles.badge, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}>
          <CalendarClock size={12} color={themeColors.primary} />
          <Text style={[styles.badgeText, { color: themeColors.text }]}>{unpaid.length} active</Text>
        </View>
        <Text style={[styles.nextText, { color: themeColors.subtext }]} numberOfLines={1}>
          {getNextDueText()}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginVertical: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftCol: {
    gap: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '800',
  },
  rightCol: {
    alignItems: 'flex-end',
    gap: 2,
    maxWidth: '50%',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  nextText: {
    fontSize: 10,
    fontWeight: '500',
  },
});
