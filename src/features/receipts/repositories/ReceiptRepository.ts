import { Receipt } from '../domain/Receipt';

export interface ReceiptRepository {
  getAll(userId: string): Promise<Receipt[]>;
  getById(id: string): Promise<Receipt | null>;
  getByFingerprint(fingerprint: string): Promise<Receipt | null>;
  create(receipt: Omit<Receipt, 'createdAt' | 'updatedAt' | 'syncStatus'>): Promise<Receipt>;
  update(id: string, updates: Partial<Receipt>): Promise<Receipt>;
  delete(id: string): Promise<void>;
  search(userId: string, query: string): Promise<Receipt[]>;
}
