import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useExpenseStore } from '../store/expense.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CATEGORY_LIST } from '../../../shared/constants/categories';
import { colors } from '../../../shared/theme/colors';
import { expenseStyles } from '../styles/expense.styles';

export const ExpenseFilter: React.FC = () => {
  const { themeColors } = useAppTheme();
  const selectedCategory = useExpenseStore((s) => s.selectedCategory);
  const setSelectedCategory = useExpenseStore((s) => s.setSelectedCategory);

  return (
    <View style={expenseStyles.categoryBar}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={CATEGORY_LIST}
        keyExtractor={(item) => item}
        contentContainerStyle={expenseStyles.categoryList}
        renderItem={({ item }) => {
          const isSelected = selectedCategory === item;
          return (
            <TouchableOpacity
              onPress={() => setSelectedCategory(item)}
              activeOpacity={0.7}
              style={[
                expenseStyles.catTab,
                {
                  backgroundColor: isSelected ? colors.brand.plum : themeColors.card,
                  borderColor: isSelected ? colors.brand.plum : themeColors.border,
                },
              ]}
            >
              <Text style={[expenseStyles.catTabText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};
