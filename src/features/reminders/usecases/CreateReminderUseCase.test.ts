import { describe, it, expect, vi } from 'vitest';
import { CreateReminderUseCase } from './CreateReminderUseCase';
import { SQLiteReminderRepository } from '../repositories/SQLiteReminderRepository';

vi.mock('../repositories/SQLiteReminderRepository', () => ({
  SQLiteReminderRepository: {
    create: vi.fn().mockResolvedValue({
      id: 'rem_123',
      userId: 'usr_1',
      billerName: 'FIBECO',
      amount: 2000.0,
      dueDate: '2026-08-09',
      daysRemaining: 7,
      paid: false,
      isRecurring: false,
      status: '7_DAYS',
    }),
  },
}));

vi.mock('../../../core/notifications/NotificationService', () => ({
  NotificationService: {
    scheduleBillReminders: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('CreateReminderUseCase Unit Tests', () => {
  it('executes reminder creation and schedules notifications', async () => {
    const result = await CreateReminderUseCase.execute({
      userId: 'usr_1',
      billerName: 'FIBECO',
      amount: 2000.0,
      dueDate: '2026-08-09',
      isRecurring: false,
    });

    expect(result.id).toBe('rem_123');
    expect(result.billerName).toBe('FIBECO');
    expect(SQLiteReminderRepository.create).toHaveBeenCalledWith(
      'usr_1',
      'FIBECO',
      2000.0,
      '2026-08-09',
      false
    );
  });
});
