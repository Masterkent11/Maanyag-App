import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Check, Trash2 } from 'lucide-react-native';
import { reminderModalStyles as styles } from './ReminderModal.styles';
import { colors } from '../../../shared/theme/colors';

interface ReminderFooterProps {
  isEdit: boolean;
  onSave: () => void;
  onDelete: () => void;
  isLoading?: boolean;
}

export const ReminderFooter: React.FC<ReminderFooterProps> = React.memo(({ isEdit, onSave, onDelete, isLoading }) => {
  return (
    <View style={styles.actionsRow}>
      {isEdit && (
        <TouchableOpacity onPress={onDelete} style={styles.deleteBtn} activeOpacity={0.7}>
          <Trash2 size={20} color={colors.status.danger} />
        </TouchableOpacity>
      )}
      <TouchableOpacity
        onPress={onSave}
        disabled={isLoading}
        style={[styles.saveBtn, { backgroundColor: colors.brand.plum }]}
        activeOpacity={0.8}
      >
        <Check size={20} color="#FFFFFF" />
        <Text style={styles.saveBtnText}>{isLoading ? 'Saving...' : 'Save Reminder'}</Text>
      </TouchableOpacity>
    </View>
  );
});
