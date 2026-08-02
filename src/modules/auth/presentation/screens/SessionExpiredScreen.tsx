import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Lock } from 'lucide-react-native';
import { colors, spacing, typography } from '../../../../shared/theme';
import { AuthLayout } from '../components/AuthLayout';
import { PrimaryButton } from '../components/PrimaryButton';

export const SessionExpiredScreen: React.FC = () => {
  return (
    <AuthLayout>
      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <Lock color={colors.brand.coral} size={48} />
        </View>
        <Text style={styles.title}>Session Expired</Text>
        <Text style={styles.subtitle}>
          For your security, your session has timed out. Please sign in again to continue.
        </Text>
        <PrimaryButton label="Sign In Again" onPress={() => router.replace('/auth/sign-in')} />
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.neutral.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
});
