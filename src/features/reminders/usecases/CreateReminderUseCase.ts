import { SQLiteReminderRepository } from '../repositories/SQLiteReminderRepository';
import { NotificationService } from '../../../core/notifications/NotificationService';
import { CreateReminderDTO } from '../dto/ReminderDTO';
import { ReminderEntity } from '../domain/ReminderEntity';

export class CreateReminderUseCase {
  static async execute(dto: CreateReminderDTO): Promise<ReminderEntity> {
    const item = await SQLiteReminderRepository.create(
      dto.userId,
      dto.billerName.trim(),
      dto.amount,
      dto.dueDate,
      dto.isRecurring || false
    );
    await NotificationService.scheduleBillReminders(dto.billerName, dto.amount, dto.dueDate);
    return item;
  }
}
