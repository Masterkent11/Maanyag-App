import { ReceiptRepository } from './ReceiptRepository';
import { SQLiteReceiptRepository } from './SQLiteReceiptRepository';

let instance: ReceiptRepository | null = null;

export class ReceiptRepositoryFactory {
  static getRepository(): ReceiptRepository {
    if (!instance) {
      instance = new SQLiteReceiptRepository();
    }
    return instance;
  }
}
