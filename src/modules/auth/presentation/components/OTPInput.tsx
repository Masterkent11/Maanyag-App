import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { colors, radius, spacing, typography } from '../../../../shared/theme';

interface OTPInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
}

export function OTPInput<T extends FieldValues>({ control, name }: OTPInputProps<T>) {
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
                    digits[index] ? styles.activeBox : null,
                    error ? styles.errorBox : null,
                  ]}
                >
                  <Text style={styles.digitText}>{digits[index] || ''}</Text>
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
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBox: {
    borderColor: colors.brand.coral,
    backgroundColor: 'rgba(239, 135, 103, 0.15)',
  },
  errorBox: {
    borderColor: colors.brand.coral,
  },
  digitText: {
    ...typography.h2,
    color: colors.neutral.white,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  errorText: {
    ...typography.caption,
    color: colors.brand.coral,
    marginTop: spacing.xs,
  },
});
