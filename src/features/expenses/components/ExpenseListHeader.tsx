import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { typography } from '../../../shared/theme/typography';
import { spacing } from '../../../shared/theme/spacing';

export const ExpenseListHeader: React.FC = () => {
  const { themeColors } = useAppTheme();
  const router = useRouter();

  return (
    <View style={[styles.headerContainer, { backgroundColor: themeColors.bg, borderBottomColor: themeColors.border }]}>
      <Text style={[styles.title, { color: themeColors.text }]}>Expenses</Text>

      <TouchableOpacity
        onPress={() => router.push('/expenses/add')}
        style={[styles.addBtn, { backgroundColor: themeColors.primary }]}
        activeOpacity={0.8}
        accessibilityLabel="Add Expense"
      >
        <Plus size={16} color="#FFFFFF" strokeWidth={2.5} />
        <Text style={styles.addBtnText}>Add Expense</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
  },
  title: {
    ...typography.h2,
    fontSize: 20,
    fontWeight: '700',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: {
    ...typography.caption,
    color: '#FFFFFF',
    fontWeight: '700',
    marginLeft: 6,
    fontSize: 13,
  },
});
