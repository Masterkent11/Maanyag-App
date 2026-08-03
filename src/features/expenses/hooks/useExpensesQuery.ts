import { useQuery } from '@tanstack/react-query';
import { GetExpensesUseCase } from '../usecases/GetExpensesUseCase';
import { useExpenseStore } from '../store/expense.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { useEffect } from 'react';

export function useExpensesQuery() {
  const user = useAuth((s) => s.user);
  const setExpenses = useExpenseStore((s) => s.setExpenses);
  const expenses = useExpenseStore((s) => s.expenses);
  const searchQuery = useExpenseStore((s) => s.searchQuery);
  const selectedCategory = useExpenseStore((s) => s.selectedCategory);

  const query = useQuery({
    queryKey: ['expenses', user?.id || 'local'],
    queryFn: async () => {
      const activeId = user?.id || 'local_user';
      return GetExpensesUseCase.execute(activeId);
    },
    enabled: true,
  });

  useEffect(() => {
    if (query.data) {
      setExpenses(query.data);
    }
  }, [query.data, setExpenses]);

  const filteredExpenses = expenses.filter((e) => {
    const matchesCat = selectedCategory === 'All' || e.category === selectedCategory;
    const matchesQuery = e.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return {
    expenses: filteredExpenses,
    isLoading: query.isLoading,
    refetch: query.refetch,
  };
}
