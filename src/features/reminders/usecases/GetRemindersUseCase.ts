import { SQLiteReminderRepository } from '../repositories/SQLiteReminderRepository';
import { BillReminderItem } from '../store/reminder.store';

export class GetRemindersUseCase {
  static async execute(userId: string): Promise<BillReminderItem[]> {
    let list = await SQLiteReminderRepository.getAll(userId);
    if (list.length === 0) {
      const r1 = await SQLiteReminderRepository.create(userId, 'FIBECO Electric Bill', 1840.00, '2026-08-15', true);
      const r2 = await SQLiteReminderRepository.create(userId, 'Bukidnon Water District', 420.00, '2026-08-18', true);
      const r3 = await SQLiteReminderRepository.create(userId, 'PLDT Home Fiber', 1699.00, '2026-08-20', true);
      return [r1, r2, r3];
    }
    return list;
  }
}
