import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { colors, spacing, typography } from '../../../../shared/theme';
import { AuthLayout } from '../components/AuthLayout';
import { PrimaryButton } from '../components/PrimaryButton';

interface OfflineMaintenanceScreenProps {
  onRetry?: () => void;
}

export const OfflineMaintenanceScreen: React.FC<OfflineMaintenanceScreenProps> = ({ onRetry }) => {
  return (
    <AuthLayout>
      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <WifiOff color={colors.brand.coral} size={48} />
        </View>
        <Text style={styles.title}>Connection Offline</Text>
        <Text style={styles.subtitle}>
          Please check your internet connection to sync your financial data and authenticate.
        </Text>
        {onRetry ? <PrimaryButton label="Retry Connection" onPress={onRetry} /> : null}
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.neutral.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
});
