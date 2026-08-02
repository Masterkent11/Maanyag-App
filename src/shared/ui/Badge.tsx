import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { border } from '../theme/border';

interface BadgeProps {
  label: string;
  variant?: 'utility' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  colorOverride?: string;
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'neutral', colorOverride, style }) => {
  const getBadgeColor = () => {
    if (colorOverride) return colorOverride;
    switch (variant) {
      case 'success':
        return colors.status.success;
      case 'warning':
        return colors.status.warning;
      case 'danger':
        return colors.status.danger;
      case 'info':
        return colors.status.info;
      case 'utility':
        return colors.brand.primary;
      default:
        return colors.text.secondary;
    }
  };

  const bg = getBadgeColor();

  return (
    <View style={[styles.badge, { backgroundColor: bg + '20', borderColor: bg }, style]}>
      <Text style={[styles.text, { color: bg }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: radius.full,
    borderWidth: border.thin,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
});
