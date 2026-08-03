import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateExpenseUseCase, CreateExpenseDTO } from '../usecases/CreateExpenseUseCase';
import { useExpenseStore } from '../store/expense.store';
import { DashboardQueryKeys } from '../../../shared/query/DashboardQueryKeys';

export function useCreateExpenseMutation() {
  const queryClient = useQueryClient();
  const addExpense = useExpenseStore((s) => s.addExpense);

  return useMutation({
    mutationFn: async (dto: CreateExpenseDTO) => {
      return CreateExpenseUseCase.execute(dto);
    },
    onSuccess: (newExpense) => {
      addExpense(newExpense);
      
      // Centralized query invalidation via DashboardQueryKeys
      queryClient.invalidateQueries({ queryKey: DashboardQueryKeys.expenses() });
      queryClient.invalidateQueries({ queryKey: DashboardQueryKeys.snapshot() });
      queryClient.invalidateQueries({ queryKey: DashboardQueryKeys.metrics() });
      queryClient.invalidateQueries({ queryKey: DashboardQueryKeys.summary() });
      queryClient.invalidateQueries({ queryKey: DashboardQueryKeys.budgetProgress() });
      queryClient.invalidateQueries({ queryKey: DashboardQueryKeys.expenseTrend() });
    },
  });
}

