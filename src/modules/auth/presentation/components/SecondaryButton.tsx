import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { radius, spacing, typography, border, opacity } from '../../../../shared/theme';

interface SecondaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  label,
  onPress,
  disabled = false,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: themeColors.card,
          borderColor: themeColors.primary,
        },
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={opacity.pressed}
    >
      <Text style={[styles.label, { color: themeColors.primary }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: border.thin,
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xs,
  },
  disabled: {
    opacity: opacity.disabled,
  },
  label: {
    ...typography.subtitle,
    fontWeight: '600',
  },
});
