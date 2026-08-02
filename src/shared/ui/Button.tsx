import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { Globe, Apple } from 'lucide-react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { colors } from '../theme/colors';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { border } from '../theme/border';
import { opacity } from '../theme/opacity';

export interface ButtonProps {
  title?: string;
  label?: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'google' | 'apple';
  icon?: React.ReactNode;
  loading?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  label,
  onPress,
  variant = 'primary',
  icon,
  loading,
  isLoading,
  disabled = false,
  style,
  textStyle,
}) => {
  const { themeColors, shadows } = useAppTheme();
  const buttonText = label || title || '';
  const isBusy = isLoading || loading || false;

  const getBackgroundColor = () => {
    if (disabled) return colors.text.disabled;
    switch (variant) {
      case 'primary':
        return themeColors.primary;
      case 'accent':
        return colors.brand.cta;
      case 'secondary':
        return themeColors.card;
      case 'google':
      case 'apple':
        return themeColors.surface;
      case 'outline':
      case 'ghost':
        return 'transparent';
      case 'danger':
        return colors.status.danger;
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.text.inverse;
    if (variant === 'secondary' || variant === 'outline') return themeColors.primary;
    if (variant === 'google' || variant === 'apple' || variant === 'ghost') return themeColors.text;
    return colors.text.inverse;
  };

  const getBorderColor = () => {
    if (variant === 'secondary' || variant === 'outline') return themeColors.primary;
    if (variant === 'google' || variant === 'apple') return themeColors.border;
    return 'transparent';
  };

  const renderIcon = () => {
    if (icon) return <View style={styles.iconWrapper}>{icon}</View>;
    if (variant === 'google')
      return (
        <View style={styles.iconWrapper}>
          <Globe color="#4285F4" size={20} />
        </View>
      );
    if (variant === 'apple')
      return (
        <View style={styles.iconWrapper}>
          <Apple color={themeColors.text} size={20} />
        </View>
      );
    return null;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isBusy}
      activeOpacity={opacity.pressed}
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          borderWidth: getBorderColor() !== 'transparent' ? border.thin : border.none,
        },
        variant === 'primary' && shadows.xs,
        style,
      ]}
    >
      {isBusy ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {renderIcon()}
          <Text style={[styles.text, { color: getTextColor() }, textStyle]}>{buttonText}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: radius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    marginVertical: spacing.xs,
  },
  iconWrapper: {
    marginRight: spacing.sm,
  },
  text: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    letterSpacing: 0.3,
  },
});
