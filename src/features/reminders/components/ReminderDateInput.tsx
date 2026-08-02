import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { Calendar } from 'lucide-react-native';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { ReminderFormData } from '../validation/reminderSchema';
import { reminderModalStyles as styles } from './ReminderModal.styles';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';

interface ReminderDateInputProps {
  control: Control<ReminderFormData>;
  errors: FieldErrors<ReminderFormData>;
}

export const ReminderDateInput: React.FC<ReminderDateInputProps> = React.memo(({ control, errors }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={{ gap: 4 }}>
      <Text style={[styles.label, { color: themeColors.subtext }]}>Due Date (YYYY-MM-DD)</Text>
      <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
        <Calendar size={18} color={colors.brand.mauve} />
        <Controller
          control={control}
          name="dueDate"
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="2026-08-15"
              placeholderTextColor={themeColors.subtext}
              style={[styles.input, { color: themeColors.text }]}
              value={value}
              onChangeText={onChange}
            />
          )}
        />
      </View>
      {errors.dueDate && <Text style={styles.errorText}>{errors.dueDate.message}</Text>}
    </View>
  );
});
