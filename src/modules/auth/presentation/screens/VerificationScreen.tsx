import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { colors, spacing, typography } from '../../../../shared/theme';
import { verificationSchema, VerificationFormData } from '../../application/validators/authSchemas';
import { useVerification } from '../hooks/useVerification';
import { useNavigationStore } from '../stores/navigationStore';
import { AuthLayout } from '../components/AuthLayout';
import { AuthHeader } from '../components/AuthHeader';
import { OTPInput } from '../components/OTPInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { ErrorBanner } from '../components/ErrorBanner';

export const VerificationScreen: React.FC = () => {
  const { verifyOtp, resendOtp, isLoading, error } = useVerification();

  const email = useNavigationStore((s) => s.pendingVerificationEmail);
  const type = useNavigationStore((s) => s.verificationType);
  const countdownSeconds = useNavigationStore((s) => s.countdownSeconds);
  const setCountdownSeconds = useNavigationStore((s) => s.setCountdownSeconds);

  const { control, handleSubmit } = useForm<VerificationFormData>({
    resolver: zodResolver(verificationSchema),
    defaultValues: { code: '' },
  });

  useEffect(() => {
    if (countdownSeconds <= 0) return;

    const timer = setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [countdownSeconds, setCountdownSeconds]);

  const onSubmit = async (data: VerificationFormData) => {
    const success = await verifyOtp(email || '', data.code, type);
    if (success) {
      router.replace('/(tabs)');
    }
  };

  const handleResend = async () => {
    if (countdownSeconds > 0) return;
    const success = await resendOtp(email || '', type === 'recovery' ? 'recovery' : 'signup');
    if (success) {
      setCountdownSeconds(60);
    }
  };

  return (
    <AuthLayout>
      <AuthHeader
        title="Verify Code"
        subtitle={`Enter the 6-digit code sent to ${email || 'your email'}`}
        showBack
        onBackPress={() => router.back()}
      />

      <ErrorBanner message={error} />

      <OTPInput control={control} name="code" />

      <PrimaryButton label="Verify & Continue" onPress={handleSubmit(onSubmit)} isLoading={isLoading} />

      <View style={styles.resendRow}>
        <Text style={styles.resendPrompt}>Didn't receive a code? </Text>
        <TouchableOpacity onPress={handleResend} disabled={countdownSeconds > 0} activeOpacity={0.8}>
          <Text style={[styles.resendAction, countdownSeconds > 0 && styles.disabledText]}>
            {countdownSeconds > 0 ? `Resend in ${countdownSeconds}s` : 'Resend Code'}
          </Text>
        </TouchableOpacity>
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  resendPrompt: {
    ...typography.caption,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  resendAction: {
    ...typography.caption,
    color: colors.brand.coral,
    fontWeight: '700',
  },
  disabledText: {
    color: 'rgba(255, 255, 255, 0.4)',
  },
});
