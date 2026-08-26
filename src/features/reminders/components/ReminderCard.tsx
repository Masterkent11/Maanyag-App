import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight, CheckCircle2 } from 'lucide-react-native';
import { BillReminderItem, useReminderStore } from '../store/reminder.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CategoryIcon, inferCategoryFromMerchant } from '../../../shared/ui/CategoryIcon';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { reminderStyles } from '../styles/reminder.styles';

export const ReminderCard: React.FC<{ item: BillReminderItem }> = ({ item }) => {
  const { themeColors } = useAppTheme();
  const togglePaid = useReminderStore((s) => s.togglePaid);

  const handleToggle = () => {
    togglePaid(item.id, !item.paid, 'usr_guest');
  };

  const getStatusStyle = () => {
    if (item.paid) {
      return {
        label: 'Paid',
        badgeBg: 'rgba(39, 174, 96, 0.12)',
        textColor: colors.status.success,
        borderColor: 'transparent',
      };
    }
    if (item.daysRemaining < 0) {
      return {
        label: 'Overdue',
        badgeBg: 'rgba(235, 87, 87, 0.12)',
        textColor: colors.status.danger,
        borderColor: 'rgba(235, 87, 87, 0.3)',
      };
    }
    if (item.daysRemaining <= 3) {
      return {
        label: `Due in ${item.daysRemaining} days`,
        badgeBg: 'rgba(242, 153, 74, 0.12)',
        textColor: colors.status.warning,
        borderColor: 'rgba(242, 153, 74, 0.25)',
      };
    }
    return {
      label: `In ${item.daysRemaining} days`,
      badgeBg: 'rgba(126, 87, 168, 0.1)',
      textColor: colors.brand.plum,
      borderColor: 'transparent',
    };
  };

  const status = getStatusStyle();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handleToggle}
      style={[
        reminderStyles.card,
        {
          backgroundColor: themeColors.card,
          borderColor: status.borderColor !== 'transparent' ? status.borderColor : themeColors.border,
        },
      ]}
    >
      <CategoryIcon category={inferCategoryFromMerchant(item.billerName)} compact />

      <View style={reminderStyles.cardBody}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12, backgroundColor: status.badgeBg }}>
            <Text style={{ fontSize: 10, fontWeight: '700', color: status.textColor }}>{status.label}</Text>
          </View>
        </View>

        <Text style={[reminderStyles.billerName, { color: themeColors.text }]}>{item.billerName}</Text>
        <Text style={[reminderStyles.dueText, { color: themeColors.subtext }]}>
          {labels.reminders.dueDateLabel(item.dueDate)}
        </Text>
      </View>

      <View style={reminderStyles.cardRight}>
        <CurrencyText amount={item.amount} style={reminderStyles.amount} />
        {item.paid ? (
          <CheckCircle2 size={18} color={colors.status.success} strokeWidth={2.5} />
        ) : (
          <ChevronRight size={16} color={colors.neutral.gray} strokeWidth={2} />
        )}
      </View>
    </TouchableOpacity>
  );
};
