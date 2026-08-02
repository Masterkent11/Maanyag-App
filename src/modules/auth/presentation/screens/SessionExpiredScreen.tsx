import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ShieldAlert } from 'lucide-react-native';
import { colors, spacing, typography } from '../../../../shared/theme';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { Button } from '../../../../shared/ui/Button';

export const SessionExpiredScreen: React.FC = () => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <View style={styles.iconWrap}>
        <ShieldAlert size={48} color={colors.status.warning} />
      </View>
      <Text style={[styles.title, { color: themeColors.text }]}>Session Expired</Text>
      <Text style={[styles.subtitle, { color: themeColors.subtext }]}>
        Your security token has expired. Please sign in again to access your account securely.
      </Text>
      <Button variant="primary" label="Sign In Again" onPress={() => router.replace('/auth/sign-in')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
});
