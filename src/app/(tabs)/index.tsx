import React from 'react';
import { ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDashboardQuery } from '../../features/dashboard/hooks/useDashboardQuery';
import { DashboardHeader } from '../../features/dashboard/components/DashboardHeader';
import { HeroSpendingCard } from '../../features/dashboard/components/HeroSpendingCard';
import { QuickStatsRow } from '../../features/dashboard/components/QuickStatsRow';
import { BudgetProgressWidget } from '../../features/dashboard/components/BudgetProgressWidget';
import { AIInsightsCard } from '../../features/dashboard/components/AIInsightsCard';
import { UpcomingBillsSection } from '../../features/dashboard/components/UpcomingBillsSection';
import { RecentReceiptsList } from '../../features/dashboard/components/RecentReceiptsList';
import { AuthModal } from '../../features/auth/components/AuthModal';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { dashboardStyles } from '../../features/dashboard/styles/dashboard.styles';

export default function DashboardScreen() {
  const { isLoading, refetch } = useDashboardQuery();
  const { themeColors } = useAppTheme();

  return (
    <SafeAreaView style={[dashboardStyles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView
        contentContainerStyle={dashboardStyles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={themeColors.text} />}
      >
        <DashboardHeader />
        <HeroSpendingCard />
        <BudgetProgressWidget />
        <AIInsightsCard />
        <QuickStatsRow />
        <UpcomingBillsSection />
        <RecentReceiptsList />
      </ScrollView>
      <AuthModal />
    </SafeAreaView>
  );
}
