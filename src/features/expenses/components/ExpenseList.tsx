import React from 'react';
import { FlatList } from 'react-native';
import { Wallet } from 'lucide-react-native';
import { Expense } from '../domain/Expense';
import { ExpenseCard } from './ExpenseCard';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { expenseStyles } from '../styles/expense.styles';
import { labels } from '../../../shared/constants/labels';

interface ExpenseListProps {
  data: Expense[];
  isLoading?: boolean;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ data, isLoading }) => {
  if (data.length === 0 && !isLoading) {
    return (
      <EmptyState
        icon={Wallet}
        title={labels.expenses.emptyStateText}
        subtitle="Mag-add ng expense gamit ang + Add button sa taas."
      />
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={expenseStyles.listContent}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <ExpenseCard item={item} />}
    />
  );
};
