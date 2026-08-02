import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reminderFormSchema, ReminderFormData } from '../validation/reminderSchema';
import { useEffect } from 'react';
import { BillReminderItem } from '../store/reminder.store';

export function useReminderForm(selectedReminder?: BillReminderItem | null) {
  const form = useForm<ReminderFormData>({
    resolver: zodResolver(reminderFormSchema),
    defaultValues: {
      billerName: '',
      amount: '',
      dueDate: '',
      isRecurring: false,
    },
  });

  useEffect(() => {
    if (selectedReminder) {
      form.reset({
        billerName: selectedReminder.billerName,
        amount: String(selectedReminder.amount),
        dueDate: selectedReminder.dueDate,
        isRecurring: Boolean(selectedReminder.isRecurring),
      });
    } else {
      const defaultDate = new Date();
      defaultDate.setDate(defaultDate.getDate() + 7);
      form.reset({
        billerName: '',
        amount: '',
        dueDate: defaultDate.toISOString().split('T')[0],
        isRecurring: false,
      });
    }
  }, [selectedReminder, form.reset]);

  return form;
}
