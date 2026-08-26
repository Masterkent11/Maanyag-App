import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CalendarClock, AlertCircle } from 'lucide-react-native';
import { BillReminderItem } from '../store/reminder.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { CurrencyText } from '../../../shared/ui/CurrencyText';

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
    return `Next: ${nextDue.billerName} in ${nextDue.daysRemaining} days`;
  };

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <View style={styles.leftCol}>
        <Text style={[styles.label, { color: themeColors.subtext }]}>Upcoming Bills Total</Text>
        <CurrencyText amount={totalUpcoming} style={[styles.totalAmount, { color: themeColors.text }]} />
      </View>
      <View style={styles.rightCol}>
        <View style={[styles.badge, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F0EDF1' }]}>
          <CalendarClock size={12} color={colors.brand.plum} />
          <Text style={[styles.badgeText, { color: themeColors.text }]}>{unpaid.length} active</Text>
        </View>
        <Text style={[styles.nextText, { color: nextDue && nextDue.daysRemaining <= 3 ? colors.status.warning : themeColors.subtext }]} numberOfLines={1}>
          {getNextDueText()}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 88,
  },
  leftCol: {
    gap: 2,
  },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: typography.sizes.xl,
    fontWeight: '800',
  },
  rightCol: {
    alignItems: 'flex-end',
    gap: 6,
    maxWidth: '48%',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.full,
  },
  badgeText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  nextText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
