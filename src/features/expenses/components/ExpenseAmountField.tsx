import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { formatPhilippinePeso } from '../hooks/useCurrencyInput';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';

interface ExpenseAmountFieldProps {
  value: string; // raw numeric string e.g. "48.00"
  onChangeText: (text: string) => void;
  error?: string;
}

export const ExpenseAmountField: React.FC<ExpenseAmountFieldProps> = ({ value, onChangeText, error }) => {
  const { themeColors } = useAppTheme();

  const handleTextChange = (text: string) => {
    // Keep numbers and one decimal dot
    const cleaned = text.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    if (parts.length > 2) return;
    onChangeText(cleaned);
  };

  const handleClear = () => {
    onChangeText('');
  };

  const displayFormatted = value ? formatPhilippinePeso(value) : '';
  const activeColor = themeColors.primary;

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionLabel, { color: themeColors.subtext }]}>AMOUNT</Text>

      <View style={[styles.inputBox, { backgroundColor: themeColors.card, borderColor: error ? '#E74C3C' : activeColor }]}>
        <View style={styles.leftValueRow}>
          <Text style={[styles.currencyPrefix, { color: activeColor }]}>₱</Text>
          <TextInput
            style={[styles.numericInput, { color: activeColor }]}
            placeholder="0.00"
            placeholderTextColor={themeColors.subtext}
            keyboardType="decimal-pad"
            value={value}
            onChangeText={handleTextChange}
          />
        </View>

        {value !== '' && (
          <TouchableOpacity onPress={handleClear} activeOpacity={0.7} style={styles.clearBtn}>
            <Text style={[styles.clearText, { color: activeColor }]}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {displayFormatted !== '' && (
        <Text style={[styles.formattedSubtitle, { color: activeColor }]}>{displayFormatted}</Text>
      )}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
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
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  leftValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  currencyPrefix: {
    fontSize: 18,
    fontWeight: '700',
    marginRight: 6,
  },
  numericInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    padding: 0,
  },
  clearBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
  },
  formattedSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
    marginLeft: 4,
  },
  errorText: {
    fontSize: 12,
    color: '#E74C3C',
    marginTop: 4,
    marginLeft: 4,
  },
});
