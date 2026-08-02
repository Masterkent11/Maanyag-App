import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import { colors, spacing, typography } from '../../../../shared/theme';
import { forgotPasswordSchema, ForgotPasswordFormData } from '../../application/validators/authSchemas';
import { useForgotPassword } from '../hooks/useForgotPassword';
import { useNavigationStore } from '../stores/navigationStore';
import { AuthLayout } from '../components/AuthLayout';
import { AuthHeader } from '../components/AuthHeader';
import { EmailInput } from '../components/EmailInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { ErrorBanner } from '../components/ErrorBanner';

export const ForgotPasswordScreen: React.FC = () => {
  const { requestReset, isLoading, error } = useForgotPassword();
  const setPendingVerification = useNavigationStore((s) => s.setPendingVerification);

  const { control, handleSubmit, formState } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const isSubmitted = formState.isSubmitSuccessful && !error;

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const success = await requestReset(data.email);
    if (success) {
      setPendingVerification(data.email, 'recovery');
    }
  };

  return (
    <AuthLayout>
      <AuthHeader
        title="Reset Password"
        subtitle="Enter your account email to receive a password reset code"
        showBack
        onBackPress={() => router.back()}
      />

      <ErrorBanner message={error} />

      {isSubmitted ? (
        <View style={styles.successCard}>
          <CheckCircle2 color="#34D399" size={48} />
          <Text style={styles.successTitle}>Instructions Sent!</Text>
          <Text style={styles.successText}>
            We sent a verification code to your email. Check your inbox and follow the steps.
          </Text>
          <PrimaryButton
            label="Enter Verification Code"
            onPress={() => router.push('/auth/verification')}
          />
        </View>
      ) : (
        <>
          <EmailInput control={control} name="email" />
          <PrimaryButton label="Send Reset Code" onPress={handleSubmit(onSubmit)} isLoading={isLoading} />
        </>
      )}

      <SecondaryButton label="Back to Sign In" onPress={() => router.push('/auth/sign-in')} />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  successCard: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  successTitle: {
    ...typography.h2,
    color: colors.neutral.white,
    marginTop: spacing.md,
  },
  successText: {
    ...typography.body,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginVertical: spacing.md,
  },
});
