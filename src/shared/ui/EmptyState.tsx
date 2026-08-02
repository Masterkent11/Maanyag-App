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
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon: Icon, title, subtitle }) => {
  const { themeColors } = useAppTheme();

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
  wrap: {
    padding: spacing.xl,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 6,
    textAlign: 'center',
    lineHeight: 20,
  },
});
