import React from 'react';
import { View } from 'react-native';
import { useExpenseStore } from '../store/expense.store';
import { SearchBar } from '../../../shared/ui/SearchBar';
import { labels } from '../../../shared/constants/labels';
import { expenseStyles } from '../styles/expense.styles';

export const ExpenseSearch: React.FC = () => {
  const searchQuery = useExpenseStore((s) => s.searchQuery);
  const setSearchQuery = useExpenseStore((s) => s.setSearchQuery);

  return (
    <View style={expenseStyles.searchContainer}>
      <SearchBar
        placeholder={labels.expenses.searchPlaceholder}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
    </View>
  );
};
