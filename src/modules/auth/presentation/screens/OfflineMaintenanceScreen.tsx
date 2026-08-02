import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { colors, spacing, typography } from '../../../../shared/theme';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { Button } from '../../../../shared/ui/Button';

export interface OfflineMaintenanceScreenProps {
  onRetry?: () => void;
}

export const OfflineMaintenanceScreen: React.FC<OfflineMaintenanceScreenProps> = ({ onRetry }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <View style={styles.iconWrap}>
        <WifiOff size={48} color={colors.brand.cta} />
      </View>
      <Text style={[styles.title, { color: themeColors.text }]}>No Internet Connection</Text>
      <Text style={[styles.subtitle, { color: themeColors.subtext }]}>
        Maanyag requires a network connection for initial authentication. Local data will automatically sync when online.
      </Text>
      {onRetry ? <Button variant="primary" label="Retry Connection" onPress={onRetry} /> : null}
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
    backgroundColor: 'rgba(255, 138, 101, 0.15)',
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
