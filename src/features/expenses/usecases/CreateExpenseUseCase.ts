import { ExpenseRepositoryFactory } from '../repositories/ExpenseRepositoryFactory';
import { Expense, CategoryType } from '../domain/Expense';

export interface CreateExpenseDTO {
  userId: string;
  title: string;
  amount: number;
  category: CategoryType;
  date?: string;
  isUtility?: boolean;
}

export class CreateExpenseUseCase {
  static async execute(dto: CreateExpenseDTO): Promise<Expense> {
    const repo = ExpenseRepositoryFactory.getRepository();
    return repo.create({
      id: 'exp_' + Date.now(),
      userId: dto.userId,
      title: dto.title,
      amount: dto.amount,
      category: dto.category,
      date: dto.date || new Date().toISOString().split('T')[0],
      isUtility: dto.isUtility ?? true,
    });
  }
}
