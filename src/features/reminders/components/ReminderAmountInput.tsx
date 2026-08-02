import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { ReminderFormData } from '../validation/reminderSchema';
import { reminderModalStyles as styles } from './ReminderModal.styles';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';

interface ReminderAmountInputProps {
  control: Control<ReminderFormData>;
  errors: FieldErrors<ReminderFormData>;
}

export const ReminderAmountInput: React.FC<ReminderAmountInputProps> = React.memo(({ control, errors }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={{ gap: 4 }}>
      <Text style={[styles.label, { color: themeColors.subtext }]}>Amount Due (₱)</Text>
      <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
        <Text style={[styles.currencyPrefix, { color: themeColors.subtext }]}>₱</Text>
        <Controller
          control={control}
          name="amount"
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="0.00"
              placeholderTextColor={themeColors.subtext}
              keyboardType="numeric"
              style={[styles.input, { color: themeColors.text }]}
              value={value}
              onChangeText={onChange}
            />
          )}
        />
      </View>
      {errors.amount && <Text style={styles.errorText}>{errors.amount.message}</Text>}
    </View>
  );
});
