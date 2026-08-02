import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, CheckSquare, Square } from 'lucide-react-native';
import { colors, radius, spacing, typography, border } from '../../../../shared/theme';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { registerSchema, RegisterFormData } from '../../application/validators/authSchemas';
import { PasswordPolicy } from '../../application/policies/PasswordPolicy';
import { SignUpViewModel } from '../view-models/SignUpViewModel';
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
import { Divider } from '../components/Divider';
import { ErrorBanner } from '../components/ErrorBanner';

export const SignUpScreen: React.FC = () => {
  const { themeColors } = useAppTheme();
  const isLoading = useLoadingStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const passwordVisible = useNavigationStore((s) => s.passwordVisible);
  const togglePasswordVisible = useNavigationStore((s) => s.togglePasswordVisible);
  const confirmPasswordVisible = useNavigationStore((s) => s.confirmPasswordVisible);
  const toggleConfirmPasswordVisible = useNavigationStore((s) => s.toggleConfirmPasswordVisible);

  const { control, handleSubmit, watch } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      termsAccepted: true,
    },
  });

  const passwordValue = watch('password') || '';
  const strength = PasswordPolicy.evaluate(passwordValue);

  const onSubmit = async (data: RegisterFormData) => {
    await SignUpViewModel.submitSignUp(data.fullName, data.email, data.password);
  };

  return (
    <AuthLayout>
      <AuthHeader
        title="Create Account"
        subtitle="Join Maanyag for intelligent financial management"
        showBack
        onBackPress={() => authContainer.navigationService.back()}
      />

      <ErrorBanner message={error} />

      <GoogleButton onPress={SignInViewModel.submitGoogleSignIn} disabled={isLoading} label="Sign up with Google" />

      <Divider label="OR REGISTER WITH EMAIL" />

      {/* Full Name Field */}
      <Controller
        control={control}
        name="fullName"
        render={({ field: { onChange, onBlur, value }, fieldState: { error: fieldError } }) => (
          <View style={styles.inputContainer}>
            <Text style={[styles.inputLabel, { color: themeColors.text }]}>Full Name</Text>
            <View
              style={[
                styles.inputWrapper,
                {
                  backgroundColor: themeColors.card,
                  borderColor: fieldError ? '#EF8767' : themeColors.border,
                },
              ]}
            >
              <User color={themeColors.subtext} size={20} style={styles.icon} />
              <TextInput
                style={[styles.input, { color: themeColors.text }]}
                placeholder="Jane Doe"
                placeholderTextColor={themeColors.subtext}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            </View>
            {fieldError?.message ? <Text style={styles.errorText}>{fieldError.message}</Text> : null}
          </View>
        )}
      />

      <EmailField control={control} name="email" />

      <PasswordField
        control={control}
        name="password"
        isPasswordVisible={passwordVisible}
        onToggleVisibility={togglePasswordVisible}
      />

      {/* Password Strength Bar */}
      {passwordValue.length > 0 && (
        <View style={styles.strengthContainer}>
          <View style={styles.strengthRow}>
            <Text style={[styles.strengthLabel, { color: themeColors.subtext }]}>Strength: </Text>
            <Text style={[styles.strengthValue, { color: themeColors.text }]}>{strength.label}</Text>
          </View>
          <View style={styles.strengthBarBackground}>
            <View
              style={[
                styles.strengthBarFill,
                { width: `${(strength.score / 4) * 100}%` },
                strength.score <= 1
                  ? { backgroundColor: colors.brand.coral }
                  : strength.score === 2
                  ? { backgroundColor: '#F59E0B' }
                  : { backgroundColor: '#34D399' },
              ]}
            />
          </View>
        </View>
      )}

      <PasswordField
        control={control}
        name="confirmPassword"
        label="Confirm Password"
        isPasswordVisible={confirmPasswordVisible}
        onToggleVisibility={toggleConfirmPasswordVisible}
      />

      {/* Terms Checkbox */}
      <Controller
        control={control}
        name="termsAccepted"
        render={({ field: { onChange, value }, fieldState: { error: termsError } }) => (
          <View style={styles.termsContainer}>
            <TouchableOpacity onPress={() => onChange(!value)} activeOpacity={0.7} style={styles.checkboxRow}>
              {value ? (
                <CheckSquare color={colors.brand.coral} size={20} />
              ) : (
                <Square color={themeColors.subtext} size={20} />
              )}
              <Text style={[styles.termsText, { color: themeColors.subtext }]}>
                I agree to the <Text style={styles.linkText}>Terms of Service</Text> and{' '}
                <Text style={styles.linkText}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>
            {termsError?.message ? <Text style={styles.errorText}>{termsError.message}</Text> : null}
          </View>
        )}
      />

      <PrimaryButton label="Complete Sign Up" onPress={handleSubmit(onSubmit)} isLoading={isLoading} />

      <AuthFooter
        promptText="Already have an account?"
        actionText="Sign In"
        onActionPress={() => authContainer.navigationService.navigate('/auth/sign-in')}
      />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: spacing.xs,
  },
  inputLabel: {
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
    color: colors.brand.coral,
    marginTop: 4,
  },
  strengthContainer: {
    marginVertical: spacing.xs,
  },
  strengthRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  strengthLabel: {
    ...typography.caption,
  },
  strengthValue: {
    ...typography.caption,
    fontWeight: '700',
  },
  strengthBarBackground: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
  },
  strengthBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  termsContainer: {
    marginVertical: spacing.md,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsText: {
    ...typography.caption,
    marginLeft: spacing.xs,
    flex: 1,
  },
  linkText: {
    color: colors.brand.coral,
    fontWeight: '700',
  },
});
