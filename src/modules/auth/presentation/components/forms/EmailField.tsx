import React from 'react';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { Mail } from 'lucide-react-native';
import { useAppTheme } from '../../../../../shared/providers/ThemeProvider';
import { Input } from '../../../../../shared/ui/Input';

interface EmailFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
}

export function EmailField<T extends FieldValues>({
  control,
  name,
  label = 'Email Address',
  placeholder = 'name@example.com',
}: EmailFieldProps<T>) {
  const { themeColors } = useAppTheme();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <Input
          label={label}
          placeholder={placeholder}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          error={error?.message}
          leftIcon={<Mail color={themeColors.subtext} size={20} />}
        />
      )}
    />
  );
}
