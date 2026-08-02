import React from 'react';
import { ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDashboardQuery } from '../../features/dashboard/hooks/useDashboardQuery';
import { DashboardHeader } from '../../features/dashboard/components/DashboardHeader';
import { HeroSpendingCard } from '../../features/dashboard/components/HeroSpendingCard';
import { QuickStatsRow } from '../../features/dashboard/components/QuickStatsRow';
import { UpcomingBillsSection } from '../../features/dashboard/components/UpcomingBillsSection';
import { BudgetProgressWidget } from '../../features/budgets/components/BudgetProgressWidget';
import { RecentReceiptsList } from '../../features/dashboard/components/RecentReceiptsList';
import { AIInsightsCard } from '../../features/dashboard/components/AIInsightsCard';
import { AuthModal } from '../../features/auth/components/AuthModal';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { dashboardStyles } from '../../features/dashboard/styles/dashboard.styles';

export default function DashboardScreen() {
  const { isLoading, refetch } = useDashboardQuery();
  const { themeColors } = useAppTheme();

  return (
    <SafeAreaView style={[dashboardStyles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView
        contentContainerStyle={[dashboardStyles.scroll, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={themeColors.text} />}
      >
        {/* 1. Header: Avatar + Greeting + Settings */}
        <DashboardHeader />

        {/* 2. Hero: Primary monthly spending anchor */}
        <HeroSpendingCard />

        {/* 3. Quick Stats: Current KPI snapshot */}
        <QuickStatsRow />

        {/* 4. Upcoming Bills: Actionable near-term items */}
        <UpcomingBillsSection />

        {/* 5. Budget Progress: Monthly limit tracker */}
        <BudgetProgressWidget />

        {/* 6. Recent Receipts: Historical vault overview */}
        <RecentReceiptsList />

        {/* 7. AI Insights: Supplements real data — placed last */}
        <AIInsightsCard />
      </ScrollView>
      <AuthModal />
    </SafeAreaView>
  );
}
