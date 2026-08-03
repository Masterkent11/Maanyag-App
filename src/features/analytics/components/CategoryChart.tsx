import React from 'react';
import { View, Text } from 'react-native';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdown';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { analyticsStyles } from '../styles/analytics.styles';

interface CategoryChartProps {
  categories: CategoryBreakdownItem[];
}

export const CategoryChart: React.FC<CategoryChartProps> = ({ categories }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={[analyticsStyles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <Text style={[analyticsStyles.subtitleText, { color: themeColors.subtext }]}>Category Distribution</Text>

      {categories.length === 0 ? (
        <Text style={{ color: themeColors.subtext, fontSize: 13, marginVertical: 8 }}>
          No expenses recorded for this timeframe.
        </Text>
      ) : (
        categories.slice(0, 4).map((item) => (
          <View key={item.category} style={analyticsStyles.categoryRow}>
            <View style={{ flex: 1 }}>
              <Text style={[analyticsStyles.categoryName, { color: themeColors.text }]}>{item.category}</Text>
              <View style={[analyticsStyles.track, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : themeColors.border }]}>
                <View style={[analyticsStyles.bar, { width: `${item.percentage}%`, backgroundColor: themeColors.primary }]} />
              </View>
            </View>
            <Text style={[analyticsStyles.categoryAmount, { color: themeColors.text, marginLeft: 16 }]}>
              ₱{item.amount.toLocaleString()} ({item.percentage}%)
            </Text>
          </View>
        ))
      )}
    </View>
  );
};
