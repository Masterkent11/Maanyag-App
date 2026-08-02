import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { colors, radius, spacing, typography, opacity } from '../../../../shared/theme';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  isLoading = false,
  disabled = false,
}) => {
  const { themeColors, shadows } = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: themeColors.primary },
        shadows.xs,
        (disabled || isLoading) && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={opacity.pressed}
    >
      {isLoading ? (
        <ActivityIndicator color={colors.text.inverse} size="small" />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.xl,
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
  },
  disabled: {
    opacity: opacity.disabled,
  },
  label: {
    ...typography.subtitle,
    color: colors.text.inverse,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
