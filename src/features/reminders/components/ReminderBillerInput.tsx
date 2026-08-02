import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { ReminderFormData } from '../validation/reminderSchema';
import { reminderModalStyles as styles } from './ReminderModal.styles';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';

interface ReminderBillerInputProps {
  control: Control<ReminderFormData>;
  errors: FieldErrors<ReminderFormData>;
}

export const ReminderBillerInput: React.FC<ReminderBillerInputProps> = React.memo(({ control, errors }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={{ gap: 4 }}>
      <Text style={[styles.label, { color: themeColors.subtext }]}>Biller / Merchant Name</Text>
      <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
        <Controller
          control={control}
          name="billerName"
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="e.g. FIBECO Electricity, Water, Internet"
              placeholderTextColor={themeColors.subtext}
              style={[styles.input, { color: themeColors.text }]}
              value={value}
              onChangeText={onChange}
            />
          )}
        />
      </View>
      {errors.billerName && <Text style={styles.errorText}>{errors.billerName.message}</Text>}
    </View>
  );
});
