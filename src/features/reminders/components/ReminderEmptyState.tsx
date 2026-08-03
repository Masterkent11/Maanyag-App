import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CalendarClock } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

export const ReminderEmptyState: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.compactWrap,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: themeColors.border,
        },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}>
        <CalendarClock size={18} color={themeColors.primary} strokeWidth={2} />
      </View>
      <View style={styles.textGroup}>
        <Text style={[styles.title, { color: themeColors.text }]}>No upcoming bill reminders</Text>
        <Text style={[styles.subtitle, { color: themeColors.subtext }]}>
          Scanned receipts automatically sync due dates here.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  compactWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm + 2,
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textGroup: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 11,
    lineHeight: 15,
  },
});
