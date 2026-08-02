import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Search, Bell, Settings } from 'lucide-react-native';
import { useAuth } from '../../auth/hooks/useAuth';
import { SettingsModal } from '../../settings/components/SettingsModal';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { dashboardStyles } from '../styles/dashboard.styles';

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
  const { themeColors } = useAppTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const displayName = user?.displayName || labels.dashboard.defaultUser;

  return (
    <View style={dashboardStyles.header}>
      <TouchableOpacity
        onPress={() => (user?.isAnonymous ? openAuthModal() : setSettingsOpen(true))}
        style={dashboardStyles.headerLeft}
        activeOpacity={0.8}
      >
        <View style={dashboardStyles.avatar}>
          <Text style={dashboardStyles.avatarText}>{getInitials(displayName)}</Text>
        </View>
        <View>
          <Text style={[dashboardStyles.greet, { color: themeColors.subtext }]}>{labels.dashboard.greeting}</Text>
          <Text style={[dashboardStyles.userName, { color: themeColors.text }]}>{displayName}</Text>
        </View>
      </TouchableOpacity>

      <View style={dashboardStyles.headerActions}>
        <TouchableOpacity
          onPress={() => setSettingsOpen(true)}
          style={[dashboardStyles.iconBtn, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
          activeOpacity={0.7}
        >
          <Settings size={20} color={themeColors.text} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <SettingsModal visible={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </View>
  );
};
