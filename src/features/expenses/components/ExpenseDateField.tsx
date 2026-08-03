import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Calendar as CalendarIcon } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';

interface ExpenseDateFieldProps {
  value: string; // YYYY-MM-DD
  onChangeDate: (dateStr: string) => void;
  error?: string;
}

export const ExpenseDateField: React.FC<ExpenseDateFieldProps> = ({ value, onChangeDate, error }) => {
  const { themeColors } = useAppTheme();
  const [showPicker, setShowPicker] = useState(false);

  const currentDate = value ? new Date(value) : new Date();

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const formatted = `${year}-${month}-${day}`;
      onChangeDate(formatted);
    }
  };

  const formattedDisplay = currentDate.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionLabel, { color: themeColors.subtext }]}>DATE</Text>

      <TouchableOpacity
        style={[
          styles.inputBox,
          {
            backgroundColor: themeColors.card,
            borderColor: error ? '#E74C3C' : themeColors.border,
          },
        ]}
        onPress={() => setShowPicker(true)}
        activeOpacity={0.75}
      >
        <Text style={[styles.dateValueText, { color: themeColors.text }]}>{formattedDisplay}</Text>
        <CalendarIcon size={20} color={themeColors.subtext} />
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {showPicker && (
        <DateTimePicker
          value={currentDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={handleDateChange}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  inputBox: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  dateValueText: {
    fontSize: 16,
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: '#E74C3C',
    marginTop: 4,
    marginLeft: 4,
  },
});
