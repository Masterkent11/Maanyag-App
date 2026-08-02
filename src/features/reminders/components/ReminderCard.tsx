import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Bell, ChevronRight } from 'lucide-react-native';
import { BillReminderItem } from '../store/reminder.store';
import { NotificationService } from '../../../core/notifications/NotificationService';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CategoryIcon, inferCategoryFromMerchant } from '../../../shared/ui/CategoryIcon';
import { Badge } from '../../../shared/ui/Badge';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { reminderStyles } from '../styles/reminder.styles';

export const ReminderCard: React.FC<{ item: BillReminderItem }> = ({ item }) => {
  const { themeColors } = useAppTheme();

  const handleScheduleTestAlert = async () => {
    const ids = await NotificationService.scheduleBillReminders(item.billerName, item.amount, item.dueDate);
    Alert.alert('Alert Scheduled', `Expo notifications active for ${item.billerName} (${ids.length} alerts scheduled).`);
  };

  const getStatusBadge = (days: number) => {
    if (days <= 0) return <Badge label="Due Today" variant="danger" />;
    if (days <= 3) return <Badge label={`${days} days left`} variant="danger" />;
    if (days <= 7) return <Badge label={`${days} days left`} variant="warning" />;
    return <Badge label={`${days} days left`} variant="info" />;
  };

  const isUrgent = item.daysRemaining <= 3;

  return (
    <View
      style={[
        reminderStyles.card,
        { backgroundColor: themeColors.card, borderColor: isUrgent ? 'rgba(239,135,103,0.35)' : themeColors.border },
        isUrgent && reminderStyles.cardUrgent,
      ]}
    >
      <CategoryIcon category={inferCategoryFromMerchant(item.billerName)} compact />
      <View style={reminderStyles.cardBody}>
        <View style={reminderStyles.tagRow}>{getStatusBadge(item.daysRemaining)}</View>
        <Text style={[reminderStyles.billerName, { color: themeColors.text }]}>{item.billerName}</Text>
        <Text style={[reminderStyles.dueText, { color: themeColors.subtext }]}>
          {labels.reminders.dueDateLabel(item.dueDate)}
        </Text>
      </View>
      <View style={reminderStyles.cardRight}>
        <CurrencyText amount={item.amount} style={reminderStyles.amount} />
        <TouchableOpacity onPress={handleScheduleTestAlert} style={reminderStyles.bellBtn} activeOpacity={0.7}>
          <Bell size={14} color={colors.brand.plum} strokeWidth={2.5} />
        </TouchableOpacity>
        <ChevronRight size={16} color={colors.neutral.gray} strokeWidth={2} />
      </View>
    </View>
  );
};
