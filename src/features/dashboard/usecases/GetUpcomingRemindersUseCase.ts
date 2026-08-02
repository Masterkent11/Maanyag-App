import { SQLiteReminderRepositoryImpl } from '../../reminders/repositories/SQLiteReminderRepository';
import { UpcomingBill } from '../domain/entities/DashboardSnapshot';
import { MerchantNormalizerService } from '../application/services/MerchantNormalizerService';
import { ReminderEntity } from '../../reminders/domain/ReminderEntity';

export class GetUpcomingRemindersUseCase {
  constructor(private reminderRepo: SQLiteReminderRepositoryImpl) {}

  public async execute(userId: string): Promise<UpcomingBill[]> {
    const reminders: ReminderEntity[] = await this.reminderRepo.getAll(userId);
    const now = new Date();

    return reminders
      .filter((r) => !r.paid)
      .map((r) => {
        const dueDate = new Date(r.dueDate);
        const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 3600 * 24));

        let status: 'OVERDUE' | 'DUE_TODAY' | 'UPCOMING' = 'UPCOMING';
        if (diffDays < 0) status = 'OVERDUE';
        else if (diffDays === 0) status = 'DUE_TODAY';

        const canonical = MerchantNormalizerService.normalize(r.billerName);

        return {
          id: r.id,
          merchantName: canonical.displayName,
          amount: r.amount,
          dueDate,
          status,
          categoryKey: canonical.category.toLowerCase(),
          isUrgent: status === 'OVERDUE' || status === 'DUE_TODAY',
        };
      })
      .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  }
}
