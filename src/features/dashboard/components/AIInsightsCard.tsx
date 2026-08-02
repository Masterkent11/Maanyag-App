import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Sparkles } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { useDashboardStore } from '../store/dashboard.store';

export const AIInsightsCard: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const router = useRouter();
  const snapshot = useDashboardStore((s) => s.snapshot);

  const insights = snapshot?.financialInsights ?? [];
  const insight = insights[0];

  if (!insight) {
    return (
      <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
        <EmptyState
          icon={Sparkles}
          title="No financial insights yet"
          subtitle="Scan your first receipt to receive personalized AI insights and budget forecasts."
        />
      </View>
    );
  }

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
        <Text style={{ fontSize: 10, color: themeColors.subtext, fontWeight: '700' }}>
          {insight.source} ({Math.round(insight.confidenceScore * 100)}%)
        </Text>
      </View>

      <Text style={[styles.title, { color: themeColors.text }]}>{insight.title}</Text>
      <Text style={[styles.description, { color: themeColors.subtext }]}>{insight.description}</Text>

      <TouchableOpacity
        style={styles.actionBtn}
        activeOpacity={0.7}
        onPress={() => router.push('/(tabs)/vault')}
      >
        <Text style={styles.actionBtnText}>View Analysis</Text>
        <ArrowRight size={14} color={colors.brand.coral} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    paddingBottom: 0,
  },
  title: {
    fontSize: typography.sizes.md,
    fontWeight: '700',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  description: {
    fontSize: typography.sizes.xs,
    lineHeight: 18,
    paddingHorizontal: spacing.md,
    paddingTop: 4,
    paddingBottom: spacing.sm,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  actionBtnText: {
    color: colors.brand.coral,
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
});
