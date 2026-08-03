import React from 'react';
import { Text, TextStyle, StyleProp } from 'react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { useSettingsStore } from '../stores/settings.store';
import { typography } from '../theme/typography';

interface CurrencyTextProps {
  amount: number;
  style?: StyleProp<TextStyle>;
  symbol?: string;
}

export const CurrencyText: React.FC<CurrencyTextProps> = ({ amount, style, symbol }) => {
  const { themeColors } = useAppTheme();
  const defaultSymbol = useSettingsStore((s) => s.currencySymbol);
  const activeSymbol = symbol ?? defaultSymbol;

  const formatted = amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Text style={[{ color: themeColors.text, fontSize: typography.sizes.md, fontWeight: typography.weights.semibold }, style]}>
      {activeSymbol}{formatted}
    </Text>
  );
};
