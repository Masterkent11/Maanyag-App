import { Remindable } from '../../../shared/types/remindable';

export type ReminderStatus = '7_DAYS' | '3_DAYS' | 'DUE_TODAY' | 'OVERDUE';

export interface ReminderEntity extends Partial<Remindable> {
  id: string;
  userId: string;
  billerName: string;
  amount: number;
  dueDate: string;
  daysRemaining: number;
  paid: boolean;
  isRecurring: boolean;
  frequency: string;
  status: ReminderStatus;
  createdAt?: string;
  updatedAt?: string;
}
