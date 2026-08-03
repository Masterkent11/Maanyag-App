import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Settings, Bell } from 'lucide-react-native';
import { useAuth } from '../../auth/hooks/useAuth';
import { SettingsModal } from '../../settings/components/SettingsModal';
import { useLabels } from '../../../shared/constants/labels';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { radius } from '../../../shared/theme/radius';

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const DashboardHeader: React.FC = () => {
  const user = useAuth((s) => s.user);
  const openAuthModal = useAuth((s) => s.openAuthModal);
  const labels = useLabels();
  const { themeColors } = useAppTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const displayName = user?.displayName || labels.dashboard.defaultUser;

  const handleNotificationPress = () => {
    Alert.alert('Notifications Center', 'You have 3 active community advisories and bill reminders.');
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={() => (user?.isAnonymous ? openAuthModal() : setSettingsOpen(true))}
        style={styles.headerLeft}
        activeOpacity={0.8}
      >
        <View style={[styles.avatar, { backgroundColor: themeColors.primary }]}>
          <Text style={styles.avatarText}>{getInitials(displayName)}</Text>
        </View>
        <View style={styles.textCol}>
          <Text style={[styles.greet, { color: themeColors.subtext }]}>{labels.dashboard.greeting}</Text>
          <Text style={[styles.userName, { color: themeColors.text }]}>{displayName}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.headerRight}>
        <TouchableOpacity
          onPress={handleNotificationPress}
          style={[styles.iconBtn, { backgroundColor: themeColors.card, borderColor: themeColors.border, marginRight: 8 }]}
          activeOpacity={0.7}
        >
          <Bell size={18} color={themeColors.text} strokeWidth={2} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setSettingsOpen(true)}
          style={[styles.iconBtn, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
          activeOpacity={0.7}
        >
          <Settings size={18} color={themeColors.text} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <SettingsModal visible={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.sm,
    fontWeight: '800',
  },
  textCol: {
    justifyContent: 'center',
    gap: 2,
  },
  greet: {
    fontSize: typography.sizes.xs,
    fontWeight: '600',
    lineHeight: 14,
  },
  userName: {
    fontSize: typography.sizes.lg,
    fontWeight: '800',
    lineHeight: 22,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
