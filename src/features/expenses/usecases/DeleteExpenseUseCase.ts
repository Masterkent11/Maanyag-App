import { ExpenseRepositoryFactory } from '../repositories/ExpenseRepositoryFactory';

export class DeleteExpenseUseCase {
  static async execute(id: string): Promise<void> {
    const repo = ExpenseRepositoryFactory.getRepository();
    return repo.delete(id);
  }
}
