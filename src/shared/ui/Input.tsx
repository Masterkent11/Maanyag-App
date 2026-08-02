import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { spacing, radius, typography, border, colors } from '../theme';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  isPassword?: boolean;
  isPasswordVisible?: boolean;
  onTogglePasswordVisibility?: () => void;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  containerStyle,
  isPassword = false,
  isPasswordVisible = false,
  onTogglePasswordVisibility,
  style,
  placeholderTextColor,
  ...rest
}) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? <Text style={[styles.label, { color: themeColors.text }]}>{label}</Text> : null}
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: themeColors.card,
            borderColor: error ? colors.status.danger : themeColors.border,
          },
        ]}
      >
        {leftIcon ? <View style={styles.leftIconWrapper}>{leftIcon}</View> : null}
        <TextInput
          style={[styles.input, { color: themeColors.text }, style]}
          placeholderTextColor={placeholderTextColor || themeColors.subtext}
          secureTextEntry={isPassword && !isPasswordVisible}
          {...rest}
        />
        {isPassword && onTogglePasswordVisibility ? (
          <TouchableOpacity onPress={onTogglePasswordVisibility} activeOpacity={0.7} style={styles.rightIconWrapper}>
            {isPasswordVisible ? (
              <EyeOff color={themeColors.subtext} size={20} />
            ) : (
              <Eye color={themeColors.subtext} size={20} />
            )}
          </TouchableOpacity>
        ) : rightIcon ? (
          <View style={styles.rightIconWrapper}>{rightIcon}</View>
        ) : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: border.thin,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  leftIconWrapper: {
    marginRight: spacing.sm,
  },
  rightIconWrapper: {
    marginLeft: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
  },
  errorText: {
    ...typography.caption,
    color: colors.status.danger,
    marginTop: 4,
  },
});
