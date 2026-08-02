import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { colors, spacing, typography } from '../../../../shared/theme';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { Button } from '../../../../shared/ui/Button';
import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { useNavigationStore } from '../stores/navigationStore';
import { authContainer } from '../../composition/AuthContainer';
import { AuthLayout } from '../components/AuthLayout';
import { AuthHeader } from '../components/AuthHeader';
import { OTPField } from '../components/forms/OTPField';
import { ErrorBanner } from '../components/ErrorBanner';

export const VerificationScreen: React.FC = () => {
  const { themeColors } = useAppTheme();
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const pendingVerificationEmail = useNavigationStore((s) => s.pendingVerificationEmail);
  const verificationType = useNavigationStore((s) => s.verificationType);

  const { control, handleSubmit } = useForm<{ code: string }>({
    defaultValues: { code: '' },
  });

  const otpType = verificationType === 'recovery' ? 'recovery' : 'signup';

  const onSubmit = async (data: { code: string }) => {
    if (!pendingVerificationEmail) return;

    const res = await authContainer.verifyOTPUseCase.execute(
      pendingVerificationEmail,
      data.code,
      otpType
    );

    if (res.isSuccess) {
      if (otpType === 'recovery') {
        authContainer.navigationService.navigate('/auth/reset-password');
      } else {
        authContainer.navigationService.replace('/(tabs)');
      }
    }
  };

  const handleResendCode = async () => {
    if (!pendingVerificationEmail) return;
    await authContainer.resendOTPUseCase.execute(pendingVerificationEmail, otpType);
  };

  return (
    <AuthLayout>
      <AuthHeader
        title="Verify Code"
        subtitle={`Enter the 6-digit code sent to ${pendingVerificationEmail || 'your email'}`}
        showBack
        onBackPress={() => authContainer.navigationService.back()}
      />

      <ErrorBanner message={error} />

      <OTPField control={control} name="code" />

      <Button variant="primary" label="Verify & Continue" onPress={handleSubmit(onSubmit)} isLoading={isLoading} />

      <View style={styles.resendContainer}>
        <Text style={[styles.resendPrompt, { color: themeColors.subtext }]}>Didn't receive the code? </Text>
        <TouchableOpacity onPress={handleResendCode} disabled={isLoading} activeOpacity={0.8}>
          <Text style={styles.resendAction}>Resend Code</Text>
        </TouchableOpacity>
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  resendPrompt: {
    ...typography.caption,
  },
  resendAction: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.brand.cta,
  },
});
