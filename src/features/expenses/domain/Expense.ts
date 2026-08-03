import { ExpenseAttachment } from './ExpenseAttachment';

export type CategoryType = 
  | 'Electricity'
  | 'Water'
  | 'Internet'
  | 'Grocery'
  | 'Transportation'
  | 'Food'
  | 'Shopping'
  | 'Healthcare'
  | 'Education'
  | 'Entertainment'
  | 'Others';

export interface Expense {
  id: string;
  userId: string;
  receiptId?: string | null;
  title: string;
  amount: number;
  category: CategoryType;
  date: string;
  isUtility: boolean;
  paymentMethod?: string;
  notes?: string | null;
  attachment?: ExpenseAttachment | null;
  syncStatus: 'PENDING' | 'QUEUED' | 'SYNCED' | 'FAILED';
  createdAt: string;
  updatedAt: string;
}

