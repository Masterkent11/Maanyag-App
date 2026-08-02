import { create } from 'zustand';
import { Budget } from '../domain/Budget';
import { SQLiteBudgetRepository } from '../repositories/SQLiteBudgetRepository';
import { logger } from '../../../core/logger';

interface BudgetState {
  budgets: Budget[];
  isLoading: boolean;
  isBudgetModalOpen: boolean;
  selectedBudget: Budget | null;
  loadBudgets: (userId: string) => Promise<void>;
  createBudget: (userId: string, category: string, monthlyLimit: number) => Promise<void>;
  updateBudget: (id: string, monthlyLimit: number, userId: string) => Promise<void>;
  archiveBudget: (id: string, userId: string) => Promise<void>;
  deleteBudget: (id: string, userId: string) => Promise<void>;
  openBudgetModal: (budget?: Budget | null) => void;
  closeBudgetModal: () => void;
}

export const useBudgetStore = create<BudgetState>((set, get) => ({
  budgets: [],
  isLoading: false,
  isBudgetModalOpen: false,
  selectedBudget: null,

  loadBudgets: async (userId: string) => {
    set({ isLoading: true });
    try {
      let data = await SQLiteBudgetRepository.getAll(userId);
      if (data.length === 0) {
        await SQLiteBudgetRepository.create({ id: 'bgt_elec', userId, category: 'Electricity', monthlyLimit: 3000, isArchived: false });
        await SQLiteBudgetRepository.create({ id: 'bgt_water', userId, category: 'Water', monthlyLimit: 1000, isArchived: false });
        await SQLiteBudgetRepository.create({ id: 'bgt_net', userId, category: 'Internet', monthlyLimit: 2000, isArchived: false });
        await SQLiteBudgetRepository.create({ id: 'bgt_groc', userId, category: 'Grocery', monthlyLimit: 8000, isArchived: false });
        data = await SQLiteBudgetRepository.getAll(userId);
      }
      set({ budgets: data, isLoading: false });
    } catch (err) {
      logger.error('Failed loading budgets', err);
      set({ isLoading: false });
    }
  },

  createBudget: async (userId: string, category: string, monthlyLimit: number) => {
    const id = 'bgt_' + Date.now();
    await SQLiteBudgetRepository.create({
      id,
      userId,
      category,
      monthlyLimit,
      isArchived: false,
    });
    await get().loadBudgets(userId);
    set({ isBudgetModalOpen: false, selectedBudget: null });
  },

  updateBudget: async (id: string, monthlyLimit: number, userId: string) => {
    await SQLiteBudgetRepository.update(id, monthlyLimit);
    await get().loadBudgets(userId);
    set({ isBudgetModalOpen: false, selectedBudget: null });
  },

  archiveBudget: async (id: string, userId: string) => {
    await SQLiteBudgetRepository.archive(id);
    await get().loadBudgets(userId);
  },

  deleteBudget: async (id: string, userId: string) => {
    await SQLiteBudgetRepository.delete(id);
    await get().loadBudgets(userId);
  },

  openBudgetModal: (selectedBudget = null) => set({ isBudgetModalOpen: true, selectedBudget }),
  closeBudgetModal: () => set({ isBudgetModalOpen: false, selectedBudget: null }),
}));
