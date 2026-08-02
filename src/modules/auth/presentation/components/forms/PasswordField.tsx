import React from 'react';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { Lock } from 'lucide-react-native';
import { useAppTheme } from '../../../../../shared/providers/ThemeProvider';
import { Input } from '../../../../../shared/ui/Input';

interface PasswordFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  isPasswordVisible: boolean;
  onToggleVisibility: () => void;
}

export function PasswordField<T extends FieldValues>({
  control,
  name,
  label = 'Password',
  placeholder = '••••••••',
  isPasswordVisible,
  onToggleVisibility,
}: PasswordFieldProps<T>) {
  const { themeColors } = useAppTheme();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <Input
          label={label}
          placeholder={placeholder}
          autoCapitalize="none"
          autoCorrect={false}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          error={error?.message}
          isPassword
          isPasswordVisible={isPasswordVisible}
          onTogglePasswordVisibility={onToggleVisibility}
          leftIcon={<Lock color={themeColors.subtext} size={20} />}
        />
      )}
    />
  );
}
