import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Search } from 'lucide-react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { colors } from '../theme/colors';
import { elevation } from '../theme/elevation';
import { spacing } from '../theme/spacing';

interface SearchBarProps extends Pick<TextInputProps, 'placeholder' | 'value' | 'onChangeText'> {}

export const SearchBar: React.FC<SearchBarProps> = ({ placeholder, value, onChangeText }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[styles.wrap, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <Search size={18} color={colors.neutral.gray} strokeWidth={2} />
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
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    gap: 10,
    ...elevation.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
});
