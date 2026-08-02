import React, { useEffect } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Plus, Bell, PieChart, User, LogOut, Settings } from 'lucide-react-native';
import { useRemindersQuery } from '../../features/reminders/hooks/useRemindersQuery';
import { ReminderHeader } from '../../features/reminders/components/ReminderHeader';
import { ReminderList } from '../../features/reminders/components/ReminderList';
import { ReminderModal } from '../../features/reminders/components/ReminderModal';
import { BudgetModal } from '../../features/budgets/components/BudgetModal';
import { useReminderStore } from '../../features/reminders/store/reminder.store';
import { useBudgetStore } from '../../features/budgets/store/budget.store';
import { useAuth } from '../../features/auth/hooks/useAuth';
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
  const openBudgetModal = useBudgetStore((s) => s.openBudgetModal);
  const openAuthModal = useAuth((s) => s.openAuthModal);
  const user = useAuth((s) => s.user);
  const signOut = useAuth((s) => s.signOut);

  return (
    <SafeAreaView style={[reminderStyles.container, { backgroundColor: themeColors.background }]}>
      <ReminderHeader />

      {/* Account / Actions Banner */}
      <View style={[styles.accountBanner, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
        <View style={styles.accountLeft}>
          <User size={20} color={colors.brand.plum} />
          <View>
            <Text style={[styles.accountName, { color: themeColors.text }]}>
              {user?.displayName || 'Maanyag Guest'}
            </Text>
            <Text style={[styles.accountSub, { color: themeColors.subtext }]}>
              {user?.isAnonymous ? 'Guest Mode (Tap to Sign In)' : user?.email}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => (user?.isAnonymous ? openAuthModal() : signOut())}
          style={[styles.accountActionBtn, { backgroundColor: colors.brand.primary + '15' }]}
          activeOpacity={0.7}
        >
          {user?.isAnonymous ? (
            <Text style={[styles.actionBtnText, { color: colors.brand.plum }]}>Sign In</Text>
          ) : (
            <LogOut size={16} color={colors.brand.plum} />
          )}
        </TouchableOpacity>
      </View>

      {/* Quick Budget / Reminder Action Row */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          onPress={() => openBudgetModal()}
          style={[styles.actionChip, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
          activeOpacity={0.7}
        >
          <PieChart size={16} color={colors.brand.coral} />
          <Text style={[styles.actionChipText, { color: themeColors.text }]}>Manage Budgets</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => openReminderModal()}
          style={[styles.actionChip, { backgroundColor: colors.brand.plum, borderColor: colors.brand.plum }]}
          activeOpacity={0.7}
        >
          <Plus size={16} color="#FFFFFF" />
          <Text style={[styles.actionChipText, { color: '#FFFFFF' }]}>Add Bill Reminder</Text>
        </TouchableOpacity>
      </View>

      <ReminderList data={reminders} />

      <ReminderModal />
      <BudgetModal />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  accountBanner: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accountLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  accountName: {
    fontSize: typography.sizes.md,
    fontWeight: '700',
  },
  accountSub: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  accountActionBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },
  actionBtnText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    gap: spacing.xs,
  },
  actionChip: {
    flex: 1,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  actionChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
});
