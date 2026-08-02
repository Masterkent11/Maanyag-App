import { Expense } from '../domain/Expense';

export interface ExpenseRepository {
  getAll(userId: string): Promise<Expense[]>;
  getById(id: string): Promise<Expense | null>;
  create(expense: Omit<Expense, 'createdAt' | 'updatedAt' | 'syncStatus'>): Promise<Expense>;
  update(id: string, updates: Partial<Expense>): Promise<Expense>;
  delete(id: string): Promise<void>;
  getMonthlySummary(userId: string, yearMonth: string): Promise<{ category: string; total: number }[]>;
}
