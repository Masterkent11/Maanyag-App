import React from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { Lock, Eye, EyeOff } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../../../shared/theme';

interface PasswordInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  isPasswordVisible: boolean;
  onToggleVisibility: () => void;
}

export function PasswordInput<T extends FieldValues>({
  control,
  name,
  label = 'Password',
  placeholder = '••••••••',
  isPasswordVisible,
  onToggleVisibility,
}: PasswordInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={styles.container}>
          {label ? <Text style={styles.label}>{label}</Text> : null}
          <View style={[styles.inputWrapper, error && styles.inputError]}>
            <Lock color="rgba(255, 255, 255, 0.5)" size={20} style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder={placeholder}
              placeholderTextColor="rgba(255, 255, 255, 0.4)"
              secureTextEntry={!isPasswordVisible}
              autoCapitalize="none"
              autoCorrect={false}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
            <TouchableOpacity onPress={onToggleVisibility} activeOpacity={0.7}>
              {isPasswordVisible ? (
                <EyeOff color="rgba(255, 255, 255, 0.5)" size={20} />
              ) : (
                <Eye color="rgba(255, 255, 255, 0.5)" size={20} />
              )}
            </TouchableOpacity>
          </View>
          {error?.message ? <Text style={styles.errorText}>{error.message}</Text> : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
  },
  label: {
    ...typography.caption,
    color: colors.neutral.white,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  inputError: {
    borderColor: colors.brand.coral,
  },
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.neutral.white,
  },
  errorText: {
    ...typography.caption,
    color: colors.brand.coral,
    marginTop: 4,
  },
});
