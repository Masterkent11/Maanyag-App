import React from 'react';
import { View, Text, Switch } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { ReminderFormData } from '../validation/reminderSchema';
import { reminderModalStyles as styles } from './ReminderModal.styles';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';

interface ReminderRecurringSwitchProps {
  control: Control<ReminderFormData>;
}

export const ReminderRecurringSwitch: React.FC<ReminderRecurringSwitchProps> = React.memo(({ control }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={styles.switchRow}>
      <Text style={[styles.switchLabel, { color: themeColors.text }]}>Recurring Monthly Bill</Text>
      <Controller
        control={control}
        name="isRecurring"
        render={({ field: { onChange, value } }) => (
          <Switch
            value={value}
            onValueChange={onChange}
            trackColor={{ false: '#767577', true: colors.brand.coral }}
            thumbColor="#FFFFFF"
          />
        )}
      />
    </View>
  );
});
