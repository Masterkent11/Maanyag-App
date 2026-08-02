import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import * as ExpoSplashScreen from 'expo-splash-screen';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { colors, spacing, typography } from '../../../../shared/theme';
import { AuthViewModel } from '../view-models/AuthViewModel';
import { AuthStatus } from '../../domain/enums/AuthStatus';
import { authContainer } from '../../composition/AuthContainer';

ExpoSplashScreen.preventAutoHideAsync().catch(() => {});

export const SplashScreen: React.FC = () => {
  const { themeColors } = useAppTheme();

  useEffect(() => {
    let mounted = true;

    async function init() {
      await new Promise((res) => setTimeout(res, 600));

      const status = await AuthViewModel.restoreSession();

      if (mounted) {
        await ExpoSplashScreen.hideAsync().catch(() => {});

        if (status === AuthStatus.AUTHENTICATED) {
          authContainer.navigationService.replace('/(tabs)');
        } else if (status === AuthStatus.ONBOARDING_REQUIRED) {
          authContainer.navigationService.replace('/auth/onboarding');
        } else {
          authContainer.navigationService.replace('/auth/welcome');
        }
      }
    }

    init();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <View style={styles.logoContainer}>
        <Sparkles color={colors.brand.coral} size={64} />
      </View>
      <Text style={[styles.title, { color: themeColors.text }]}>MAANYAG</Text>
      <Text style={styles.subtitle}>Premium Personal Finance</Text>
      <Text style={[styles.version, { color: themeColors.subtext }]}>v1.0.0 • Enterprise Edition</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(239, 135, 103, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(239, 135, 103, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    letterSpacing: 4,
    fontWeight: '800',
  },
  subtitle: {
    ...typography.caption,
    color: colors.brand.coral,
    letterSpacing: 1.5,
    marginTop: spacing.xs,
    textTransform: 'uppercase',
  },
  version: {
    position: 'absolute',
    bottom: spacing.xxl,
    ...typography.caption,
  },
});
