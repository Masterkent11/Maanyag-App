import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { ExpenseHeader } from '../../features/expenses/components/ExpenseHeader';
import { ExpenseForm } from '../../features/expenses/components/ExpenseForm';
import { useCreateExpenseMutation } from '../../features/expenses/hooks/useCreateExpenseMutation';
import { CreateExpenseFormData } from '../../features/expenses/validation/expenseSchema';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { AuthService } from '../../features/auth/services/AuthService';
import { useAppTheme } from '../../shared/providers/ThemeProvider';

export default function AddExpenseScreen() {
  const router = useRouter();
  const { themeColors, isDark } = useAppTheme();
  const user = useAuth((s) => s.user);
  const createMutation = useCreateExpenseMutation();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/expenses');
    }
  };

  const handleSubmit = async (data: CreateExpenseFormData) => {
    const activeUser = user || (await AuthService.getCurrentUser());
    createMutation.mutate(
      {
        userId: activeUser.id,
        title: data.title,
        amount: parseFloat(data.amount),
        date: data.date,
        category: data.category,
        isUtility: data.isUtility,
        attachment: data.attachment || null,
      },
      {
        onSuccess: () => {
          handleBack();
        },
      }
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: themeColors.primary }]}>
      <StatusBar barStyle="light-content" backgroundColor={themeColors.primary} />
      <View style={[styles.container, { backgroundColor: themeColors.primary }]}>
        <ExpenseHeader onBack={handleBack} title="Add Expense" />
        <ExpenseForm onSubmitForm={handleSubmit} onCancel={handleBack} isLoading={createMutation.isPending} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
});
