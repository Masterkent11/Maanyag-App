import React from 'react';
import { View, Text } from 'react-native';
import { User, Bell } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { labels } from '../../../shared/constants/labels';
import { reminderStyles } from '../styles/reminder.styles';

export const ReminderHeader: React.FC = () => {
  const { themeColors } = useAppTheme();

  return (
    <View style={reminderStyles.header}>
      <View style={reminderStyles.headerLeft}>
        <View style={reminderStyles.headerIconWrap}>
          <User size={22} color="#FFFFFF" strokeWidth={2.2} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[reminderStyles.title, { color: themeColors.text }]}>{labels.reminders.screenTitle}</Text>
          <Text style={[reminderStyles.sub, { color: themeColors.subtext }]}>{labels.reminders.subtitle}</Text>
        </View>
      </View>
      <View style={reminderStyles.alertPill}>
        <Bell size={14} color="#FFFFFF" strokeWidth={2.5} />
        <Text style={reminderStyles.alertPillText}>On</Text>
      </View>
    </View>
  );
};
