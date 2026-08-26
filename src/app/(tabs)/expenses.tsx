import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpensesQuery } from '../../features/expenses/hooks/useExpensesQuery';
import { ExpenseHeader } from '../../features/expenses/components/ExpenseHeader';
import { AnalyticsSection } from '../../features/analytics/components/AnalyticsSection';
import { ExpenseSearch } from '../../features/expenses/components/ExpenseSearch';
import { ExpenseFilter } from '../../features/expenses/components/ExpenseFilter';
import { ExpenseList } from '../../features/expenses/components/ExpenseList';
import { ExpenseModal } from '../../features/expenses/components/ExpenseModal';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { expenseStyles } from '../../features/expenses/styles/expense.styles';

export default function ExpensesScreen() {
  const { themeColors } = useAppTheme();
  const { expenses, isLoading } = useExpensesQuery();

  return (
    <SafeAreaView style={[expenseStyles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <ExpenseHeader />
        <AnalyticsSection expenses={expenses} />
        <ExpenseSearch />
        <ExpenseFilter />
        <ExpenseList data={expenses} isLoading={isLoading} />
      </ScrollView>
      <ExpenseModal />
    </SafeAreaView>
  );
}
