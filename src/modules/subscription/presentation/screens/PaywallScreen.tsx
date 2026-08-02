import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  X,
  Sparkles,
  Camera,
  Cloud,
  HardDrive,
  TrendingUp,
  Zap,
  Activity,
  FileSpreadsheet,
  Users,
  MessageSquare,
} from 'lucide-react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { colors, radius, spacing, typography, border, opacity } from '../../../../shared/theme';
import { Button } from '../../../../shared/ui/Button';
import { useSubscriptionStore } from '../stores/subscriptionStore';
import { PaywallViewModel } from '../view-models/PaywallViewModel';
import { FeatureItem } from '../components/FeatureItem';
import { PlanCard } from '../components/PlanCard';
import { ErrorBanner } from '../../../auth/presentation/components/ErrorBanner';

const PRO_FEATURES = [
  { icon: Camera, color: colors.expenseCategory.food, title: 'AI Receipt Scanner' },
  { icon: Sparkles, color: colors.brand.accent, title: 'AI Spending Insights' },
  { icon: Cloud, color: colors.expenseCategory.transport, title: 'Unlimited Cloud Backup' },
  { icon: HardDrive, color: colors.brand.secondary, title: 'Unlimited Receipt Storage' },
  { icon: TrendingUp, color: colors.expenseCategory.income, title: 'Budget Forecast' },
  { icon: Zap, color: colors.brand.cta, title: 'Smart Bill Prediction' },
  { icon: Activity, color: colors.expenseCategory.healthcare, title: 'Financial Health Score' },
  { icon: FileSpreadsheet, color: colors.expenseCategory.education, title: 'Export to Excel & PDF' },
  { icon: Users, color: colors.brand.premiumAccent, title: 'Family Sharing' },
  { icon: MessageSquare, color: '#00897B', title: 'AI Chat Assistant' },
];

export const PaywallScreen: React.FC = () => {
  const { themeColors, isDark, shadows } = useAppTheme();
  const selectedPlanId = useSubscriptionStore((s) => s.selectedPlanId);
  const isPurchasing = useSubscriptionStore((s) => s.isPurchasing);
  const error = useSubscriptionStore((s) => s.error);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: themeColors.bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={themeColors.bg} />

      {/* Header Bar */}
      <View style={styles.headerBar}>
        <Text style={[styles.headerTitle, { color: themeColors.subtext }]}>Subscription</Text>
        <TouchableOpacity
          style={[styles.closeButton, { backgroundColor: themeColors.surface, borderColor: themeColors.border }]}
          onPress={PaywallViewModel.onClose}
          activeOpacity={opacity.pressed}
        >
          <X color={themeColors.text} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Glow Badge Icon */}
        <View style={styles.glowContainer}>
          <View style={styles.glowAura} />
          <View style={[styles.badgeIcon, { backgroundColor: 'rgba(126, 87, 168, 0.12)' }]}>
            <Sparkles color={colors.brand.accent} size={40} />
          </View>
        </View>

        {/* Title & Subtitle */}
        <Text style={[styles.title, { color: themeColors.text }]}>Maanyag PRO</Text>
        <Text style={styles.proSubtitle}>✨ AI Financial Assistant</Text>
        <Text style={[styles.description, { color: themeColors.subtext }]}>
          Unlock powerful money management with goals, budgets, syncing, and unlimited accounts tools.
        </Text>

        <ErrorBanner message={error} />

        {/* Feature List */}
        <View style={[styles.featureCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }, shadows.xs]}>
          {PRO_FEATURES.map((item, idx) => (
            <FeatureItem
              key={idx}
              icon={item.icon}
              iconColor={item.color}
              title={item.title}
            />
          ))}
        </View>

        {/* Pricing Options */}
        <View style={styles.planSection}>
          <PlanCard
            id="lifetime"
            title="Lifetime Access"
            price="₱1,299"
            period="Pay once, access forever!"
            badge="Save over 85%"
            isSelected={selectedPlanId === 'lifetime'}
            onSelect={() => PaywallViewModel.selectPlan('lifetime')}
          />
          <PlanCard
            id="monthly"
            title="Monthly Plan"
            price="₱149/month"
            period="Billed monthly • Cancel anytime"
            isSelected={selectedPlanId === 'monthly'}
            onSelect={() => PaywallViewModel.selectPlan('monthly')}
          />
        </View>

        {/* Primary CTA */}
        <Button
          variant="primary"
          label="Start Free Trial"
          onPress={PaywallViewModel.startFreeTrial}
          isLoading={isPurchasing}
        />

        {/* Secondary Link */}
        <TouchableOpacity
          style={styles.continueFreeRow}
          onPress={PaywallViewModel.onContinueFree}
          activeOpacity={opacity.pressed}
        >
          <Text style={[styles.continueFreeText, { color: themeColors.subtext }]}>Continue Free</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    ...typography.subtitle,
    fontWeight: '600',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: border.thin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  glowContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.md,
  },
  glowAura: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.brand.accent,
    opacity: 0.2,
  },
  badgeIcon: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: border.thin,
    borderColor: 'rgba(126, 87, 168, 0.3)',
  },
  title: {
    ...typography.h1,
    textAlign: 'center',
    fontWeight: '800',
  },
  proSubtitle: {
    ...typography.subtitle,
    color: colors.brand.cta,
    textAlign: 'center',
    marginTop: spacing.xs,
    fontWeight: '700',
  },
  description: {
    ...typography.body,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  featureCard: {
    borderRadius: radius.xl,
    padding: spacing.md + 2,
    borderWidth: border.thin,
    marginBottom: spacing.lg,
  },
  planSection: {
    marginBottom: spacing.md,
  },
  continueFreeRow: {
    alignItems: 'center',
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
  },
  continueFreeText: {
    ...typography.caption,
    fontWeight: '600',
  },
});
