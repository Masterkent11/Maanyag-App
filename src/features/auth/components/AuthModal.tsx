import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { X, Mail, Lock, User as UserIcon, LogIn, Globe, ArrowRight, KeyRound } from 'lucide-react-native';
import { useAuth } from '../hooks/useAuth';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

type AuthMode = 'login' | 'signup' | 'forgot';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, signInWithEmail, signUpWithEmail, signInWithGoogle, resetPassword } = useAuth();
  const { themeColors, isDark } = useAppTheme();

  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async () => {
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Please enter a valid email address.');
      return;
    }
    if (mode !== 'forgot' && !password) {
      Alert.alert('Validation Error', 'Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email.trim(), password);
        Alert.alert('Welcome Back!', 'Successfully signed in to your Maanyag account.');
      } else if (mode === 'signup') {
        await signUpWithEmail(email.trim(), password, displayName.trim());
        Alert.alert('Account Created', 'Welcome to Maanyag! Your profile has been initialized.');
      } else if (mode === 'forgot') {
        await resetPassword(email.trim());
        Alert.alert('Password Reset Sent', 'Check your inbox for password reset instructions.');
        setMode('login');
      }
    } catch (err: any) {
      Alert.alert('Authentication Error', err.message || 'Action failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      Alert.alert('Google Sign-In Error', err.message || 'Google authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={isAuthModalOpen} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <TouchableOpacity onPress={closeAuthModal} style={styles.closeBtn} activeOpacity={0.7}>
            <X size={20} color={themeColors.subtext} />
          </TouchableOpacity>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            <Text style={[styles.title, { color: themeColors.text }]}>
              {mode === 'login' ? 'Sign In to Maanyag' : mode === 'signup' ? 'Create Account' : 'Reset Password'}
            </Text>
            <Text style={[styles.subtitle, { color: themeColors.subtext }]}>
              {mode === 'login'
                ? 'Sync your receipts, budgets, and bills across devices.'
                : mode === 'signup'
                ? 'Join Maanyag for automated receipt scanning and smart budgeting.'
                : 'Enter your email to receive a password reset link.'}
            </Text>

            {mode === 'signup' && (
              <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
                <UserIcon size={18} color={colors.brand.mauve} />
                <TextInput
                  placeholder="Full Name / Display Name"
                  placeholderTextColor={themeColors.subtext}
                  style={[styles.input, { color: themeColors.text }]}
                  value={displayName}
                  onChangeText={setDisplayName}
                />
              </View>
            )}

            <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
              <Mail size={18} color={colors.brand.mauve} />
              <TextInput
                placeholder="Email Address"
                placeholderTextColor={themeColors.subtext}
                keyboardType="email-address"
                autoCapitalize="none"
                style={[styles.input, { color: themeColors.text }]}
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {mode !== 'forgot' && (
              <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
                <Lock size={18} color={colors.brand.mauve} />
                <TextInput
                  placeholder="Password"
                  placeholderTextColor={themeColors.subtext}
                  secureTextEntry
                  style={[styles.input, { color: themeColors.text }]}
                  value={password}
                  onChangeText={setPassword}
                />
              </View>
            )}

            {mode === 'login' && (
              <TouchableOpacity onPress={() => setMode('forgot')} style={styles.forgotBtn}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={handleSubmit}
              disabled={loading}
              style={[styles.submitBtn, { backgroundColor: colors.brand.plum }]}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <View style={styles.btnRow}>
                  <Text style={styles.submitBtnText}>
                    {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Sign Up' : 'Send Reset Link'}
                  </Text>
                  <ArrowRight size={18} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>

            {mode !== 'forgot' && (
              <>
                <View style={styles.dividerRow}>
                  <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
                  <Text style={[styles.dividerText, { color: themeColors.subtext }]}>OR</Text>
                  <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
                </View>

                <TouchableOpacity
                  onPress={handleGoogleSignIn}
                  disabled={loading}
                  style={[styles.googleBtn, { borderColor: themeColors.border, backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#FFFFFF' }]}
                  activeOpacity={0.7}
                >
                  <Globe size={20} color="#EA4335" />
                  <Text style={[styles.googleBtnText, { color: themeColors.text }]}>Continue with Google</Text>
                </TouchableOpacity>
              </>
            )}

            <View style={styles.switchRow}>
              <Text style={[styles.switchPrompt, { color: themeColors.subtext }]}>
                {mode === 'login' ? "Don't have an account?" : mode === 'signup' ? 'Already have an account?' : 'Remember your password?'}
              </Text>
              <TouchableOpacity
                onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}
                activeOpacity={0.7}
              >
                <Text style={styles.switchLink}>
                  {mode === 'login' ? ' Sign Up' : ' Sign In'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  card: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    maxHeight: '90%',
  },
  closeBtn: {
    alignSelf: 'flex-end',
    padding: spacing.xs,
  },
  content: {
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  title: {
    fontSize: typography.sizes.xxl,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    marginBottom: spacing.xs,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 52,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: typography.sizes.md,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    paddingVertical: spacing.xxs,
  },
  forgotText: {
    color: colors.brand.coral,
    fontSize: typography.sizes.xs,
    fontWeight: '600',
  },
  submitBtn: {
    height: 52,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.md,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xs,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    paddingHorizontal: spacing.sm,
    fontSize: typography.sizes.xs,
    fontWeight: '600',
  },
  googleBtn: {
    height: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  googleBtnText: {
    fontSize: typography.sizes.md,
    fontWeight: '600',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  switchPrompt: {
    fontSize: typography.sizes.sm,
  },
  switchLink: {
    color: colors.brand.coral,
    fontSize: typography.sizes.sm,
    fontWeight: '700',
  },
});
