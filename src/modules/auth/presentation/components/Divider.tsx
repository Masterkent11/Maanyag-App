import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { spacing, typography, border } from '../../../../shared/theme';

interface DividerProps {
  label?: string;
}

export const Divider: React.FC<DividerProps> = ({ label = 'OR' }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.line, { backgroundColor: themeColors.border }]} />
      <Text style={[styles.text, { color: themeColors.subtext }]}>{label}</Text>
      <View style={[styles.line, { backgroundColor: themeColors.border }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  line: {
    flex: 1,
    height: border.thin,
  },
  text: {
    ...typography.caption,
    marginHorizontal: spacing.md,
    fontWeight: '600',
  },
});
