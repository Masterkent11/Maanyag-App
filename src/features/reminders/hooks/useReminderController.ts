import { useReminderStore } from '../store/reminder.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { AuthService } from '../../auth/services/AuthService';
import { useReminderForm } from './useReminderForm';
import { CreateReminderUseCase } from '../usecases/CreateReminderUseCase';
import { DeleteReminderUseCase } from '../usecases/DeleteReminderUseCase';
import { DialogService } from '../../../shared/services/DialogService';
import { ReminderFormData } from '../validation/reminderSchema';

export function useReminderController() {
  const { isReminderModalOpen, selectedReminder, closeReminderModal, loadReminders } = useReminderStore();
  const user = useAuth((s) => s.user);
  const form = useReminderForm(selectedReminder);

  const handleSave = async (data: ReminderFormData) => {
    try {
      const activeUser = user || (await AuthService.getCurrentUser());
      const parsedAmount = parseFloat(data.amount);

      await CreateReminderUseCase.execute({
        userId: activeUser.id,
        billerName: data.billerName,
        amount: parsedAmount,
        dueDate: data.dueDate,
        isRecurring: data.isRecurring,
      });

      await loadReminders(activeUser.id);
      DialogService.showAlert('Bill Reminder Created', `Scheduled alerts for ${data.billerName}.`);
      closeReminderModal();
    } catch (err: any) {
      DialogService.showAlert('Error', err?.message || 'Failed saving bill reminder.');
    }
  };

  const handleDelete = async () => {
    if (!selectedReminder) return;

    DialogService.showConfirm({
      title: 'Delete Reminder',
      message: `Are you sure you want to delete ${selectedReminder.billerName}?`,
      confirmText: 'Delete',
      isDestructive: true,
      onConfirm: async () => {
        try {
          const activeUser = user || (await AuthService.getCurrentUser());
          await DeleteReminderUseCase.execute(selectedReminder.id);
          await loadReminders(activeUser.id);
          closeReminderModal();
        } catch (err: any) {
          DialogService.showAlert('Error', err?.message || 'Failed deleting reminder.');
        }
      },
    });
  };

  return {
    state: {
      isOpen: isReminderModalOpen,
      isEdit: Boolean(selectedReminder),
      selectedReminder,
      isLoading: form.formState.isSubmitting,
    },
    actions: {
      closeModal: closeReminderModal,
      onSubmit: form.handleSubmit(handleSave),
      onDelete: handleDelete,
    },
    form: {
      control: form.control,
      errors: form.formState.errors,
    },
  };
}
