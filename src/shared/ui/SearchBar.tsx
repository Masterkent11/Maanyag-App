import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Search } from 'lucide-react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import { border } from '../theme/border';

interface SearchBarProps extends Pick<TextInputProps, 'placeholder' | 'value' | 'onChangeText'> {}

export const SearchBar: React.FC<SearchBarProps> = ({ placeholder, value, onChangeText }) => {
  const { themeColors, shadows } = useAppTheme();

  return (
    <View style={[styles.wrap, { backgroundColor: themeColors.card, borderColor: themeColors.border }, shadows.xs]}>
      <Search size={18} color={themeColors.subtext} strokeWidth={2} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={themeColors.subtext}
        value={value}
        onChangeText={onChangeText}
        style={[styles.input, { color: themeColors.text }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: border.thin,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    gap: spacing.xs + 2,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
});
