import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpensesQuery } from '../../features/expenses/hooks/useExpensesQuery';
import { ExpenseListHeader } from '../../features/expenses/components/ExpenseListHeader';
import { AnalyticsSection } from '../../features/analytics/components/AnalyticsSection';
import { ExpenseSearchFilter } from '../../features/expenses/components/ExpenseSearchFilter';
import { ExpenseList } from '../../features/expenses/components/ExpenseList';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { expenseStyles } from '../../features/expenses/styles/expense.styles';

export default function ExpensesScreen() {
  const { themeColors } = useAppTheme();
  const { expenses, isLoading } = useExpensesQuery();

  return (
    <SafeAreaView style={[expenseStyles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <ExpenseListHeader />
        <AnalyticsSection expenses={expenses} />
        <ExpenseSearchFilter />
        <ExpenseList data={expenses} isLoading={isLoading} />
      </ScrollView>
    </SafeAreaView>
  );
}
