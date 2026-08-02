import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { X, DollarSign, Tag } from 'lucide-react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createExpenseSchema, CreateExpenseFormData } from '../validation/expenseSchema';
import { useCreateExpenseMutation } from '../hooks/useCreateExpenseMutation';
import { useExpenseStore } from '../store/expense.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { labels } from '../../../shared/constants/labels';
import { expenseStyles } from '../styles/expense.styles';
import { spacing } from '../../../shared/theme/spacing';
import { AuthService } from '../../auth/services/AuthService';

export const ExpenseModal: React.FC = () => {
  const { themeColors } = useAppTheme();
  const user = useAuth((s) => s.user);
  const isAddModalOpen = useExpenseStore((s) => s.isAddModalOpen);
  const setAddModalOpen = useExpenseStore((s) => s.setAddModalOpen);

  const createMutation = useCreateExpenseMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateExpenseFormData>({
    resolver: zodResolver(createExpenseSchema),
    defaultValues: {
      title: '',
      amount: '',
      category: 'Electricity',
      isUtility: true,
    },
  });

  const onSubmit = async (data: CreateExpenseFormData) => {
    const activeUser = user || (await AuthService.getCurrentUser());
    createMutation.mutate({
      userId: activeUser.id,
      title: data.title,
      amount: parseFloat(data.amount),
      category: data.category,
      isUtility: data.isUtility,
    });
    reset();
    setAddModalOpen(false);
  };

  const handleClose = () => setAddModalOpen(false);

  return (
    <Modal visible={isAddModalOpen} animationType="slide" transparent>
      <View style={expenseStyles.modalOverlay}>
        <View style={[expenseStyles.modalContent, { backgroundColor: themeColors.card }]}>
          <View style={expenseStyles.modalHeader}>
            <Text style={[expenseStyles.modalTitle, { color: themeColors.text }]}>{labels.expenses.modalTitle}</Text>
            <TouchableOpacity onPress={handleClose} style={expenseStyles.modalClose}>
              <X size={20} color={themeColors.subtext} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder={labels.expenses.titlePlaceholder}
                value={value}
                onChangeText={onChange}
                error={errors.title?.message}
                leftIcon={<Tag color={themeColors.subtext} size={18} />}
              />
            )}
          />

          <Controller
            control={control}
            name="amount"
            render={({ field: { onChange, value } }) => (
              <Input
                placeholder={labels.expenses.amountPlaceholder}
                keyboardType="decimal-pad"
                value={value}
                onChangeText={onChange}
                error={errors.amount?.message}
                leftIcon={<DollarSign color={themeColors.subtext} size={18} />}
              />
            )}
          />

          <View style={expenseStyles.modalBtnRow}>
            <Button
              title={labels.expenses.cancelBtn}
              variant="outline"
              onPress={handleClose}
              style={{ flex: 1, marginRight: spacing.xs }}
            />
            <Button
              title={labels.expenses.saveBtn}
              variant="primary"
              onPress={handleSubmit(onSubmit)}
              loading={createMutation.isPending}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};
