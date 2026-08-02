import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../../../../shared/ui/Button';
import { forgotPasswordSchema, ForgotPasswordFormData } from '../../application/validators/authSchemas';
import { AuthViewModel } from '../view-models/AuthViewModel';
import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { useNavigationStore } from '../stores/navigationStore';
import { authContainer } from '../../composition/AuthContainer';
import { AuthLayout } from '../components/AuthLayout';
import { AuthHeader } from '../components/AuthHeader';
import { AuthFooter } from '../components/AuthFooter';
import { EmailField } from '../components/forms/EmailField';
import { ErrorBanner } from '../components/ErrorBanner';

export const ForgotPasswordScreen: React.FC = () => {
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const { control, handleSubmit } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const success = await AuthViewModel.forgotPassword(data.email);
    if (success) {
      useNavigationStore.getState().setPendingVerification(data.email, 'recovery');
      authContainer.navigationService.navigate('/auth/verification');
    }
  };

  return (
    <AuthLayout>
      <AuthHeader
        title="Reset Password"
        subtitle="Enter your email to receive a password reset verification code"
        showBack
        onBackPress={() => authContainer.navigationService.back()}
      />

      <ErrorBanner message={error} />

      <EmailField control={control} name="email" />

      <Button variant="primary" label="Send Reset Code" onPress={handleSubmit(onSubmit)} isLoading={isLoading} />

      <AuthFooter
        promptText="Remembered your password?"
        actionText="Sign In"
        onActionPress={() => authContainer.navigationService.navigate('/auth/sign-in')}
      />
    </AuthLayout>
  );
};
