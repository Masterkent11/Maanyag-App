import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { useAppTheme } from '../../../../../shared/providers/ThemeProvider';
import { colors, spacing, radius, typography, border } from '../../../../../shared/theme';

interface OTPFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
}

export function OTPField<T extends FieldValues>({ control, name }: OTPFieldProps<T>) {
  const { themeColors } = useAppTheme();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const val = value || '';
        const digits = val.padEnd(6, '').split('');

        return (
          <View style={styles.container}>
            <View style={styles.boxesRow}>
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <View
                  key={index}
                  style={[
                    styles.box,
                    {
                      backgroundColor: themeColors.card,
                      borderColor: digits[index]
                        ? colors.brand.cta
                        : error
                        ? colors.status.danger
                        : themeColors.border,
                    },
                  ]}
                >
                  <Text style={[styles.digitText, { color: themeColors.text }]}>
                    {digits[index] || ''}
                  </Text>
                </View>
              ))}
            </View>
            <TextInput
              style={styles.hiddenInput}
              keyboardType="number-pad"
              maxLength={6}
              value={val}
              onChangeText={onChange}
              autoFocus
            />
            {error?.message ? <Text style={styles.errorText}>{error.message}</Text> : null}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
    alignItems: 'center',
  },
  boxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  box: {
    width: 46,
    height: 54,
    borderRadius: radius.md,
    borderWidth: border.thin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitText: {
    ...typography.h2,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  errorText: {
    ...typography.caption,
    color: colors.status.danger,
    marginTop: spacing.xs,
  },
});
