import { ExpenseRepositoryFactory } from '../repositories/ExpenseRepositoryFactory';
import { Expense } from '../domain/Expense';

export class UpdateExpenseUseCase {
  static async execute(id: string, updates: Partial<Expense>): Promise<Expense> {
    const repo = ExpenseRepositoryFactory.getRepository();
    return repo.update(id, updates);
  }
}
