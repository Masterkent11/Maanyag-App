import React from 'react';
import { View, Text } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Expense } from '../domain/Expense';
import { CategoryIcon, categoryToBillCategory } from '../../../shared/ui/CategoryIcon';
import { Badge } from '../../../shared/ui/Badge';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { expenseStyles } from '../styles/expense.styles';

export const ExpenseCard: React.FC<{ item: Expense }> = ({ item }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={[expenseStyles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <CategoryIcon category={categoryToBillCategory(item.category)} compact />
      <View style={expenseStyles.cardBody}>
        <View style={expenseStyles.tagRow}>
          <Badge label={item.category} variant="utility" />
          {item.isUtility && <Badge label="Utility" variant="warning" />}
        </View>
        <Text style={[expenseStyles.expTitle, { color: themeColors.text }]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={[expenseStyles.expDate, { color: themeColors.subtext }]}>{item.date}</Text>
      </View>
      <View style={expenseStyles.cardRight}>
        <CurrencyText amount={item.amount} style={expenseStyles.expAmount} />
        <ChevronRight size={16} color={colors.neutral.gray} strokeWidth={2} />
      </View>
    </View>
  );
};
