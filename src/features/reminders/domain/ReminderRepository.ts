import { ReminderEntity } from './ReminderEntity';

export interface ReminderRepository {
  getAll(userId: string): Promise<ReminderEntity[]>;
  create(userId: string, billerName: string, amount: number, dueDate: string, isRecurring?: boolean): Promise<ReminderEntity>;
  togglePaid(id: string, paid: boolean): Promise<void>;
  delete(id: string): Promise<void>;
}
