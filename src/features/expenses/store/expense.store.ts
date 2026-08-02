import { create } from 'zustand';
import { Expense, CategoryType } from '../domain/Expense';

interface ExpenseState {
  expenses: Expense[];
  searchQuery: string;
  selectedCategory: CategoryType | 'All';
  isAddModalOpen: boolean;
  
  setExpenses: (expenses: Expense[]) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: CategoryType | 'All') => void;
  setAddModalOpen: (open: boolean) => void;
  addExpense: (expense: Expense) => void;
}

export const useExpenseStore = create<ExpenseState>((set) => ({
  expenses: [],
  searchQuery: '',
  selectedCategory: 'All',
  isAddModalOpen: false,

  setExpenses: (expenses) => set({ expenses }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setAddModalOpen: (isAddModalOpen) => set({ isAddModalOpen }),
  addExpense: (expense) => set((state) => ({ expenses: [expense, ...state.expenses] })),
}));
