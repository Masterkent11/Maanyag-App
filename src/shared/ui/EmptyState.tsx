import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { spacing } from '../theme/spacing';
import { radius } from '../theme/radius';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  subtitle,
  compact = true,
}) => {
  const { themeColors, isDark } = useAppTheme();

  if (compact) {
    return (
      <View
        style={[
          styles.compactWrap,
          { backgroundColor: isDark ? themeColors.card : '#FFFFFF', borderColor: themeColors.border },
        ]}
      >
        <View style={[styles.compactIconWrap, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}>
          <Icon size={18} color={themeColors.accent} strokeWidth={2} />
        </View>
        <View style={styles.compactTextGroup}>
          <Text style={[styles.compactTitle, { color: themeColors.text }]}>{title}</Text>
          {subtitle && <Text style={[styles.compactSubtitle, { color: themeColors.subtext }]}>{subtitle}</Text>}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <View style={[styles.iconWrap, { backgroundColor: themeColors.surface }]}>
        <Icon size={32} color={themeColors.accent} strokeWidth={1.8} />
      </View>
      <Text style={[styles.title, { color: themeColors.text }]}>{title}</Text>
      {subtitle && <Text style={[styles.subtitle, { color: themeColors.subtext }]}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  compactWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm + 2,
    marginHorizontal: spacing.md,
    marginVertical: 4,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 10,
  },
  compactIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactTextGroup: {
    flex: 1,
  },
  compactTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  compactSubtitle: {
    fontSize: 11,
    lineHeight: 15,
  },
  wrap: {
    padding: spacing.xl,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 18,
  },
});
