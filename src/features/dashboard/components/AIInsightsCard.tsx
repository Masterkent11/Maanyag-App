import { ArrowRight } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export const AIInsightsCard: React.FC<{ title?: string; description?: string }> = ({
  title = 'Utility bills reduced by 14% this month!',
  description = 'You spend 43% more on Food than last month. You can save ₱2,300 by reducing coffee & dining purchases.',
}) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? 'rgba(143,101,154,0.15)' : 'rgba(239,135,103,0.08)',
          borderColor: isDark ? 'rgba(143,101,154,0.3)' : 'rgba(239,135,103,0.25)',
        },
      ]}
    >
      <View style={styles.headerRow}>
      </View>

      <Text style={[styles.title, { color: themeColors.text }]}>
        {title}
      </Text>
      <Text style={[styles.description, { color: themeColors.subtext }]}>
        {description}
      </Text>

      <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
        <Text style={styles.actionBtnText}>Tingnan ang Analysis</Text>
        <ArrowRight size={14} color={colors.brand.coral} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.xs,
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.brand.plum,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  title: {
    fontSize: typography.sizes.md,
    fontWeight: '700',
    marginTop: 4,
  },
  description: {
    fontSize: typography.sizes.xs,
    lineHeight: 18,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.xxs,
  },
  actionBtnText: {
    color: colors.brand.coral,
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
});
