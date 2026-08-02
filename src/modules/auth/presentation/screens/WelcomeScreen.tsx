import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { colors, radius, spacing, typography, opacity, border } from '../../../../shared/theme';
import { WelcomeViewModel } from '../view-models/WelcomeViewModel';
import { AuthLayout } from '../components/AuthLayout';
import { PrimaryButton } from '../components/PrimaryButton';
import { GoogleButton } from '../components/GoogleButton';
import { AppleButton } from '../components/AppleButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { Divider } from '../components/Divider';

export const WelcomeScreen: React.FC = () => {
  const { themeColors } = useAppTheme();

  return (
    <AuthLayout>
      <View style={styles.brandingContainer}>
        <View style={[styles.logoCircle, { backgroundColor: themeColors.surface, borderColor: themeColors.border }]}>
          <Sparkles color={colors.brand.cta} size={48} />
        </View>
        <Text style={[styles.brandTitle, { color: themeColors.primary }]}>MAANYAG</Text>
        <Text style={styles.brandSubtitle}>AI-POWERED FINANCE</Text>
        <Text style={[styles.description, { color: themeColors.subtext }]}>
          Smart receipt scanning, automated bill reminders, and AI spending insights designed for financial control.
        </Text>
      </View>

      <GoogleButton onPress={WelcomeViewModel.onContinueWithGoogle} />
      <AppleButton onPress={WelcomeViewModel.onContinueWithApple} />

      <Divider label="OR" />

      <PrimaryButton label="Continue with Email" onPress={WelcomeViewModel.onContinueWithEmail} />
      <SecondaryButton label="Create New Account" onPress={WelcomeViewModel.onCreateAccount} />

      {/* Try Demo Mode Button */}
      <TouchableOpacity
        style={[styles.demoButton, { borderColor: colors.brand.cta }]}
        onPress={WelcomeViewModel.onTryDemo}
        activeOpacity={opacity.pressed}
      >
        <Text style={styles.demoText}>Try Demo (Guest Mode)</Text>
      </TouchableOpacity>

      <View style={styles.footerRow}>
        <Text style={[styles.footerText, { color: themeColors.subtext }]}>
          By continuing you agree to our{' '}
          <Text style={styles.legalLink}>Terms of Service</Text> and{' '}
          <Text style={styles.legalLink}>Privacy Policy</Text>
        </Text>
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  brandingContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: border.thin,
    marginBottom: spacing.sm,
  },
  brandTitle: {
    ...typography.h1,
    letterSpacing: 3,
    fontWeight: '800',
  },
  brandSubtitle: {
    ...typography.caption,
    color: colors.brand.cta,
    letterSpacing: 1.5,
    marginTop: spacing.xs,
    fontWeight: '700',
  },
  description: {
    ...typography.body,
    textAlign: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  demoButton: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    borderWidth: border.thin,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 138, 101, 0.08)',
  },
  demoText: {
    ...typography.subtitle,
    color: colors.brand.cta,
    fontWeight: '700',
  },
  footerRow: {
    marginTop: spacing.xl,
    alignItems: 'center',
  },
  footerText: {
    ...typography.caption,
    textAlign: 'center',
    opacity: opacity.subtle,
  },
  legalLink: {
    color: colors.brand.cta,
    fontWeight: '700',
  },
});
