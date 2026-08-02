import { SQLiteReminderRepository } from '../repositories/SQLiteReminderRepository';

export class DeleteReminderUseCase {
  static async execute(id: string): Promise<void> {
    await SQLiteReminderRepository.delete(id);
  }
}
