import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateExpenseUseCase, CreateExpenseDTO } from '../usecases/CreateExpenseUseCase';
import { useExpenseStore } from '../store/expense.store';

export function useCreateExpenseMutation() {
  const queryClient = useQueryClient();
  const addExpense = useExpenseStore((s) => s.addExpense);
  const setAddModalOpen = useExpenseStore((s) => s.setAddModalOpen);

  return useMutation({
    mutationFn: async (dto: CreateExpenseDTO) => {
      return CreateExpenseUseCase.execute(dto);
    },
    onSuccess: (newExpense) => {
      addExpense(newExpense);
      setAddModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
    },
  });
}
