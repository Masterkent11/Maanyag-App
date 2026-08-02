import { create } from 'zustand';
import { SQLiteReminderRepository } from '../repositories/SQLiteReminderRepository';
import { GetRemindersUseCase } from '../usecases/GetRemindersUseCase';
import { NotificationService } from '../../../core/notifications/NotificationService';
import { logger } from '../../../core/logger';

export interface BillReminderItem {
  id: string;
  billerName: string;
  amount: number;
  dueDate: string;
  daysRemaining: number;
  paid?: boolean;
  isRecurring?: boolean;
  frequency?: string;
  status: '7_DAYS' | '3_DAYS' | 'DUE_TODAY' | 'OVERDUE';
}

interface ReminderState {
  reminders: BillReminderItem[];
  isLoading: boolean;
  isReminderModalOpen: boolean;
  selectedReminder: BillReminderItem | null;
  loadReminders: (userId: string) => Promise<void>;
  createReminder: (userId: string, billerName: string, amount: number, dueDate: string, isRecurring?: boolean) => Promise<void>;
  togglePaid: (id: string, paid: boolean, userId: string) => Promise<void>;
  deleteReminder: (id: string, userId: string) => Promise<void>;
  openReminderModal: (reminder?: BillReminderItem | null) => void;
  closeReminderModal: () => void;
}

export const useReminderStore = create<ReminderState>((set, get) => ({
  reminders: [],
  isLoading: false,
  isReminderModalOpen: false,
  selectedReminder: null,

  loadReminders: async (userId: string) => {
    set({ isLoading: true });
    try {
      const data = await GetRemindersUseCase.execute(userId);
      set({ reminders: data, isLoading: false });
    } catch (err) {
      logger.error('Failed loading reminders', err);
      set({ isLoading: false });
    }
  },

  createReminder: async (userId: string, billerName: string, amount: number, dueDate: string, isRecurring = false) => {
    const item = await SQLiteReminderRepository.create(userId, billerName, amount, dueDate, isRecurring);
    await NotificationService.scheduleBillReminders(billerName, amount, dueDate);
    await get().loadReminders(userId);
    set({ isReminderModalOpen: false, selectedReminder: null });
  },

  togglePaid: async (id: string, paid: boolean, userId: string) => {
    await SQLiteReminderRepository.togglePaid(id, paid);
    await get().loadReminders(userId);
  },

  deleteReminder: async (id: string, userId: string) => {
    await SQLiteReminderRepository.delete(id);
    await get().loadReminders(userId);
  },

  openReminderModal: (selectedReminder = null) => set({ isReminderModalOpen: true, selectedReminder }),
  closeReminderModal: () => set({ isReminderModalOpen: false, selectedReminder: null }),
}));
