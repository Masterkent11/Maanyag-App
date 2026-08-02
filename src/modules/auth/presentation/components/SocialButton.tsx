import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { radius, spacing, typography, border, opacity } from '../../../../shared/theme';

interface SocialButtonProps {
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  label,
  icon,
  onPress,
  disabled = false,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: themeColors.surface,
          borderColor: themeColors.border,
        },
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={opacity.pressed}
    >
      <View style={styles.iconContainer}>{icon}</View>
      <Text style={[styles.label, { color: themeColors.text }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: border.thin,
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginVertical: spacing.xs,
  },
  disabled: {
    opacity: opacity.disabled,
  },
  iconContainer: {
    marginRight: spacing.sm,
  },
  label: {
    ...typography.subtitle,
    fontWeight: '600',
  },
});
