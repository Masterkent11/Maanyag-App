import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { colors, radius, spacing, typography, border, opacity } from '../../../../shared/theme';

interface PlanCardProps {
  id: 'lifetime' | 'monthly';
  title: string;
  price: string;
  period?: string;
  badge?: string;
  isSelected: boolean;
  onSelect: () => void;
}

export const PlanCard: React.FC<PlanCardProps> = ({
  title,
  price,
  period,
  badge,
  isSelected,
  onSelect,
}) => {
  const { themeColors, shadows } = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: isSelected ? 'rgba(126, 87, 168, 0.08)' : themeColors.card,
          borderColor: isSelected ? colors.brand.accent : themeColors.border,
          borderWidth: isSelected ? border.medium : border.thin,
        },
        isSelected && shadows.sm,
      ]}
      onPress={onSelect}
      activeOpacity={opacity.pressed}
    >
      {badge ? (
        <View style={[styles.badgeContainer, { backgroundColor: themeColors.primary }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}

      <View style={styles.row}>
        {/* Radio Button */}
        <View
          style={[
            styles.radioOuter,
            { borderColor: isSelected ? colors.brand.accent : themeColors.border },
          ]}
        >
          {isSelected ? (
            <View style={[styles.radioInner, { backgroundColor: colors.brand.accent }]} />
          ) : null}
        </View>

        <View style={styles.textColumn}>
          <Text style={[styles.title, { color: themeColors.text }]}>{title}</Text>
          {period ? <Text style={[styles.period, { color: themeColors.subtext }]}>{period}</Text> : null}
        </View>

        <Text style={[styles.price, { color: themeColors.primary }]}>{price}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    padding: spacing.md + 2,
    marginVertical: spacing.xs,
    position: 'relative',
  },
  badgeContainer: {
    position: 'absolute',
    top: -10,
    right: 16,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
  },
  badgeText: {
    ...typography.caption,
    color: colors.brand.cta,
    fontWeight: '700',
    fontSize: 11,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: border.medium,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  textColumn: {
    flex: 1,
  },
  title: {
    ...typography.subtitle,
    fontWeight: '700',
  },
  period: {
    ...typography.caption,
    marginTop: 2,
  },
  price: {
    ...typography.subtitle,
    fontWeight: '800',
  },
});
