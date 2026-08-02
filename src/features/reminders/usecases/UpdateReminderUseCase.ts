import { SQLiteReminderRepository } from '../repositories/SQLiteReminderRepository';

export class UpdateReminderUseCase {
  static async togglePaid(id: string, paid: boolean): Promise<void> {
    await SQLiteReminderRepository.togglePaid(id, paid);
  }
}
