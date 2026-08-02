import { useEffect } from 'react';
import { useReminderStore } from '../store/reminder.store';
import { useAuth } from '../../auth/hooks/useAuth';

export function useRemindersQuery() {
  const loadReminders = useReminderStore((s) => s.loadReminders);
  const reminders = useReminderStore((s) => s.reminders);
  const isLoading = useReminderStore((s) => s.isLoading);
  const user = useAuth((s) => s.user);

  useEffect(() => {
    if (user?.id) {
      loadReminders(user.id);
    }
  }, [user?.id, loadReminders]);

  return {
    reminders,
    isLoading,
  };
}
