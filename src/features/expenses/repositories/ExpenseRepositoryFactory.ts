import { ExpenseRepository } from './ExpenseRepository';
import { SQLiteExpenseRepository } from './SQLiteExpenseRepository';

let instance: ExpenseRepository | null = null;

export class ExpenseRepositoryFactory {
  static getRepository(): ExpenseRepository {
    if (!instance) {
      instance = new SQLiteExpenseRepository();
    }
    return instance;
  }
}
