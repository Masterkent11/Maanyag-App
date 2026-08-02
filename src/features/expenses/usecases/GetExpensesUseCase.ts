import { ExpenseRepositoryFactory } from '../repositories/ExpenseRepositoryFactory';
import { Expense } from '../domain/Expense';

export class GetExpensesUseCase {
  static async execute(userId: string): Promise<Expense[]> {
    const repo = ExpenseRepositoryFactory.getRepository();
    let list = await repo.getAll(userId);
    if (list.length === 0) {
      const e1 = await repo.create({
        id: 'exp_seed_1',
        userId,
        title: 'FIBECO Electricity Bill',
        amount: 1840.00,
        category: 'Electricity',
        paymentMethod: 'Cash',
        date: new Date().toISOString().split('T')[0],
        isUtility: true,
      });
      const e2 = await repo.create({
        id: 'exp_seed_2',
        userId,
        title: 'Bukidnon Water District',
        amount: 420.00,
        category: 'Water',
        paymentMethod: 'GCash',
        date: new Date().toISOString().split('T')[0],
        isUtility: true,
      });
      const e3 = await repo.create({
        id: 'exp_seed_3',
        userId,
        title: 'PLDT Fiber Plan 1699',
        amount: 1699.00,
        category: 'Internet',
        paymentMethod: 'Credit Card',
        date: new Date().toISOString().split('T')[0],
        isUtility: true,
      });
      return [e1, e2, e3];
    }
    return list;
  }
}
