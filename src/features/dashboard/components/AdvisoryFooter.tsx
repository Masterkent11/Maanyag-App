import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Bell, BellCheck, Share2 } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';

interface AdvisoryFooterProps {
  isReminderSet: boolean;
  onToggleReminder: () => void;
  onShare: () => void;
}

export const AdvisoryFooter: React.FC<AdvisoryFooterProps> = ({
  isReminderSet,
  onToggleReminder,
  onShare,
}) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={styles.footerRow}>
      <TouchableOpacity
        style={[
          styles.reminderBtn,
          { backgroundColor: isReminderSet ? themeColors.accent : themeColors.primary },
        ]}
        onPress={onToggleReminder}
        activeOpacity={0.8}
      >
        {isReminderSet ? <BellCheck size={16} color="#FFFFFF" /> : <Bell size={16} color="#FFFFFF" />}
        <Text style={styles.btnText}>{isReminderSet ? 'Reminder Set' : 'Set Notification'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.shareBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F0EDF3' }]}
        onPress={onShare}
        activeOpacity={0.8}
      >
        <Share2 size={16} color={themeColors.text} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  reminderBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  shareBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
