import React from 'react';
import { View, Text } from 'react-native';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdown';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { analyticsStyles } from '../styles/analytics.styles';

interface TopCategoriesProps {
  categories: CategoryBreakdownItem[];
}

export const TopCategories: React.FC<TopCategoriesProps> = ({ categories }) => {
  const { themeColors } = useAppTheme();

  if (!categories || categories.length === 0) return null;

  return (
    <View style={[analyticsStyles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <Text style={[analyticsStyles.subtitleText, { color: themeColors.subtext }]}>Top Categories</Text>

      {categories.map((item, index) => (
        <View key={item.category} style={[analyticsStyles.categoryRow, index === categories.length - 1 && { borderBottomWidth: 0 }]}>
          <Text style={[analyticsStyles.categoryName, { color: themeColors.text }]}>
            {index + 1}. {item.category}
          </Text>
          <Text style={[analyticsStyles.categoryAmount, { color: themeColors.text }]}>
            ₱{item.amount.toLocaleString()}
          </Text>
        </View>
      ))}
    </View>
  );
};
