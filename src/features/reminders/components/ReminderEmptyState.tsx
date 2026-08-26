import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CalendarClock, ScanLine, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useReminderStore } from '../store/reminder.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export const ReminderEmptyState: React.FC = () => {
  const router = useRouter();
  const { themeColors, isDark } = useAppTheme();
  const openReminderModal = useReminderStore((s) => s.openReminderModal);

  return (
    <View style={styles.container}>
      <View style={[styles.iconAura, { backgroundColor: isDark ? 'rgba(126,87,168,0.2)' : '#F3ECF5' }]}>
        <CalendarClock size={36} color={colors.brand.plum} strokeWidth={2} />
      </View>

      <Text style={[styles.title, { color: themeColors.text }]}>Stay on top of your payments</Text>
      <Text style={[styles.subtitle, { color: themeColors.subtext }]}>
        We'll automatically detect due dates from scanned receipts or you can add manual reminders.
      </Text>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: colors.brand.plum }]}
          activeOpacity={0.8}
          onPress={() => router.push('/(tabs)/scan')}
        >
          <ScanLine size={16} color="#FFFFFF" strokeWidth={2.2} />
          <Text style={styles.primaryBtnText}>Scan Receipt</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryBtn, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
          activeOpacity={0.8}
          onPress={() => openReminderModal()}
        >
          <Plus size={16} color={themeColors.text} strokeWidth={2.2} />
          <Text style={[styles.secondaryBtnText, { color: themeColors.text }]}>Add Reminder</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl * 1.5,
    gap: spacing.xs + 2,
  },
  iconAura: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.sizes.xs,
    lineHeight: 18,
    textAlign: 'center',
    maxWidth: 280,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    width: '100%',
  },
  primaryBtn: {
    flex: 1,
    height: 44,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  secondaryBtn: {
    flex: 1,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  secondaryBtnText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
});
