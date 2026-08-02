import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { colors, spacing, typography } from '../../../../shared/theme';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { loginSchema, LoginFormData } from '../../application/validators/authSchemas';
import { SignInViewModel } from '../view-models/SignInViewModel';
import { useAuthStore } from '../stores/authStore';
import { useLoadingStore } from '../stores/loadingStore';
import { useNavigationStore } from '../stores/navigationStore';
import { authContainer } from '../../composition/AuthContainer';
import { AuthLayout } from '../components/AuthLayout';
import { AuthHeader } from '../components/AuthHeader';
import { AuthFooter } from '../components/AuthFooter';
import { EmailField } from '../components/forms/EmailField';
import { PasswordField } from '../components/forms/PasswordField';
import { PrimaryButton } from '../components/PrimaryButton';
import { GoogleButton } from '../components/GoogleButton';
import { AppleButton } from '../components/AppleButton';
import { Divider } from '../components/Divider';
import { ErrorBanner } from '../components/ErrorBanner';

export const SignInScreen: React.FC = () => {
  const { themeColors } = useAppTheme();
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const passwordVisible = useNavigationStore((s) => s.passwordVisible);
  const togglePasswordVisible = useNavigationStore((s) => s.togglePasswordVisible);

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    await SignInViewModel.submitSignIn(data.email, data.password);
  };

  return (
    <AuthLayout>
      <AuthHeader
        title="Welcome Back"
        subtitle="Sign in to access your financial dashboard"
        showBack
        onBackPress={() => authContainer.navigationService.back()}
      />

      <ErrorBanner message={error} />

      <GoogleButton onPress={SignInViewModel.submitGoogleSignIn} disabled={isLoading} />
      <AppleButton onPress={SignInViewModel.submitAppleSignIn} disabled={isLoading} />

      <Divider label="OR WITH EMAIL" />

      <EmailField control={control} name="email" />

      <PasswordField
        control={control}
        name="password"
        isPasswordVisible={passwordVisible}
        onToggleVisibility={togglePasswordVisible}
      />

      <TouchableOpacity
        style={styles.forgotButton}
        onPress={() => authContainer.navigationService.navigate('/auth/forgot-password')}
        activeOpacity={0.7}
      >
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <PrimaryButton label="Sign In" onPress={handleSubmit(onSubmit)} isLoading={isLoading} />

      <AuthFooter
        promptText="Don't have an account?"
        actionText="Create Account"
        onActionPress={() => authContainer.navigationService.navigate('/auth/sign-up')}
      />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  forgotButton: {
    alignSelf: 'flex-end',
    marginVertical: spacing.xs,
  },
  forgotText: {
    ...typography.caption,
    color: colors.brand.cta,
    fontWeight: '600',
  },
});
