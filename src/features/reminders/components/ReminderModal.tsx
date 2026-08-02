import React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { X, Bell } from 'lucide-react-native';
import { useReminderController } from '../hooks/useReminderController';
import { ReminderBillerInput } from './ReminderBillerInput';
import { ReminderAmountInput } from './ReminderAmountInput';
import { ReminderDateInput } from './ReminderDateInput';
import { ReminderRecurringSwitch } from './ReminderRecurringSwitch';
import { ReminderFooter } from './ReminderFooter';
import { reminderModalStyles as styles } from './ReminderModal.styles';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';

export const ReminderModal: React.FC = () => {
  const { state, actions, form } = useReminderController();
  const { themeColors } = useAppTheme();

  if (!state.isOpen) return null;

  return (
    <Modal visible={state.isOpen} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.headerRow}>
            <View style={styles.titleRow}>
              <Bell size={20} color={colors.brand.coral} />
              <Text style={[styles.title, { color: themeColors.text }]}>
                {state.isEdit ? 'Edit Bill Reminder' : 'New Bill Reminder'}
              </Text>
            </View>
            <TouchableOpacity onPress={actions.closeModal} style={styles.closeBtn}>
              <X size={20} color={themeColors.subtext} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <ReminderBillerInput control={form.control} errors={form.errors} />
            <ReminderAmountInput control={form.control} errors={form.errors} />
            <ReminderDateInput control={form.control} errors={form.errors} />
            <ReminderRecurringSwitch control={form.control} />
            <ReminderFooter
              isEdit={state.isEdit}
              onSave={actions.onSubmit}
              onDelete={actions.onDelete}
              isLoading={state.isLoading}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
