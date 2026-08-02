import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Plus, BarChart3 } from 'lucide-react-native';
import { useExpenseStore } from '../store/expense.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { labels } from '../../../shared/constants/labels';
import { expenseStyles } from '../styles/expense.styles';

export const ExpenseHeader: React.FC = () => {
  const { themeColors } = useAppTheme();
  const setAddModalOpen = useExpenseStore((s) => s.setAddModalOpen);

  return (
    <View style={expenseStyles.header}>
      <View style={expenseStyles.headerLeft}>
        <View style={expenseStyles.headerIconWrap}>
          <BarChart3 size={22} color="#FFFFFF" strokeWidth={2.2} />
        </View>
        <View>
          <Text style={[expenseStyles.title, { color: themeColors.text }]}>{labels.expenses.screenTitle}</Text>
          <Text style={[expenseStyles.subtitle, { color: themeColors.subtext }]}>Track gastos at utilities</Text>
        </View>
      </View>
      <TouchableOpacity style={expenseStyles.addBtn} onPress={() => setAddModalOpen(true)} activeOpacity={0.8}>
        <Plus size={18} color="#FFFFFF" strokeWidth={2.5} />
        <Text style={expenseStyles.addBtnText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};
