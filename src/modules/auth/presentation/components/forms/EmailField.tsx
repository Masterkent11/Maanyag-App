import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { Mail } from 'lucide-react-native';
import { useAppTheme } from '../../../../../shared/providers/ThemeProvider';
import { spacing, radius, typography, border } from '../../../../../shared/theme';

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
        <View style={styles.container}>
          {label ? <Text style={[styles.label, { color: themeColors.text }]}>{label}</Text> : null}
          <View
            style={[
              styles.inputWrapper,
              {
                backgroundColor: themeColors.card,
                borderColor: error ? '#EF8767' : themeColors.border,
              },
            ]}
          >
            <Mail color={themeColors.subtext} size={20} style={styles.icon} />
            <TextInput
              style={[styles.input, { color: themeColors.text }]}
              placeholder={placeholder}
              placeholderTextColor={themeColors.subtext}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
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
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
  },
  errorText: {
    ...typography.caption,
    color: '#EF8767',
    marginTop: 4,
  },
});
