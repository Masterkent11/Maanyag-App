import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ShieldCheck, Sparkles, Wallet, PieChart, Lock } from 'lucide-react-native';
import { colors, radius, spacing } from '../../../../shared/theme';

interface AuthIllustrationProps {
  type: 'welcome' | 'finance' | 'security' | 'insights' | 'verification';
}

export const AuthIllustration: React.FC<AuthIllustrationProps> = ({ type }) => {
  const renderIcon = () => {
    switch (type) {
      case 'welcome':
        return <Sparkles color={colors.brand.coral} size={64} />;
      case 'finance':
        return <Wallet color={colors.brand.coral} size={64} />;
      case 'security':
        return <ShieldCheck color={colors.brand.coral} size={64} />;
      case 'insights':
        return <PieChart color={colors.brand.coral} size={64} />;
      case 'verification':
        return <Lock color={colors.brand.coral} size={64} />;
      default:
        return <Sparkles color={colors.brand.coral} size={64} />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <View style={styles.iconCircle}>{renderIcon()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.lg,
  },
  glow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.brand.coral,
    opacity: 0.15,
  },
  iconCircle: {
    width: 110,
    height: 110,
    borderRadius: radius.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
