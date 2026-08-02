import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { colors, spacing, typography } from '../../../../shared/theme';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { Button } from '../../../../shared/ui/Button';
import { useOnboardingStore } from '../stores/onboardingStore';
import { OnboardingViewModel } from '../view-models/OnboardingViewModel';
import { authContainer } from '../../composition/AuthContainer';
import { AuthIllustration } from '../components/AuthIllustration';
import { AuthLayout } from '../components/AuthLayout';

const ONBOARDING_PAGES = [
  {
    title: 'AI Receipt Scanner',
    subtitle: 'Scan any receipt instantly with automatic merchant, total, and category detection.',
    illustration: 'finance' as const,
  },
  {
    title: 'Expense Tracking',
    subtitle: 'Categorize spending, inspect financial trends, and maintain total control of your budget.',
    illustration: 'welcome' as const,
  },
  {
    title: 'Bill Reminders',
    subtitle: 'Never miss due dates for electricity, water, or internet with real-time alerts.',
    illustration: 'insights' as const,
  },
  {
    title: 'AI Financial Insights',
    subtitle: 'Receive tailored smart financial advice and recommendations driven by AI.',
    illustration: 'security' as const,
  },
];

export const OnboardingScreen: React.FC = () => {
  const { themeColors } = useAppTheme();
  const currentPageIndex = useOnboardingStore((s) => s.currentPageIndex);
  const nextPage = useOnboardingStore((s) => s.nextPage);
  const setPageIndex = useOnboardingStore((s) => s.setPageIndex);

  const currentPage = ONBOARDING_PAGES[currentPageIndex] || ONBOARDING_PAGES[0];
  const isLastPage = currentPageIndex === ONBOARDING_PAGES.length - 1;

  const handleFinish = async () => {
    await OnboardingViewModel.completeOnboarding();
    authContainer.navigationService.replace('/auth/welcome');
  };

  const handleNext = () => {
    if (isLastPage) {
      handleFinish();
    } else {
      nextPage();
    }
  };

  return (
    <AuthLayout>
      <View style={styles.headerRow}>
        {!isLastPage ? (
          <TouchableOpacity onPress={handleFinish} activeOpacity={0.7}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>

      <AuthIllustration type={currentPage.illustration} />

      <Text style={[styles.title, { color: themeColors.text }]}>{currentPage.title}</Text>
      <Text style={[styles.subtitle, { color: themeColors.subtext }]}>{currentPage.subtitle}</Text>

      {/* Progress Dots */}
      <View style={styles.dotsRow}>
        {ONBOARDING_PAGES.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setPageIndex(index)}
            activeOpacity={0.8}
            style={[styles.dot, index === currentPageIndex && styles.activeDot]}
          />
        ))}
      </View>

      <Button variant="primary" label={isLastPage ? 'Get Started' : 'Continue'} onPress={handleNext} />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: spacing.sm,
  },
  skipText: {
    ...typography.caption,
    color: colors.brand.coral,
    fontWeight: '700',
  },
  title: {
    ...typography.h2,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    backgroundColor: colors.brand.coral,
  },
});
