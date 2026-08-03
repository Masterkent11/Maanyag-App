import React from 'react';
import { View, Text } from 'react-native';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdownItem';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { typography } from '../../../shared/theme/typography';
import { analyticsSectionStyles } from '../styles/analyticsSection.styles';

interface CategoryBreakdownProps {
  categories: CategoryBreakdownItem[];
}

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({ categories }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View>
      <Text style={[analyticsSectionStyles.sectionTitle, { color: themeColors.text }]}>Category Breakdown</Text>
      <View style={analyticsSectionStyles.breakdownWrap}>
        {categories.length === 0 ? (
          <Text style={{ color: themeColors.subtext, fontSize: typography.sizes.xs, marginTop: 4 }}>
            No spending records for this period.
          </Text>
        ) : (
          categories.map((item) => (
            <View key={item.category} style={[analyticsSectionStyles.catCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
              <View style={analyticsSectionStyles.catHeader}>
                <Text style={[analyticsSectionStyles.catName, { color: themeColors.text }]}>{item.category}</Text>
                <Text style={[analyticsSectionStyles.catAmt, { color: themeColors.text }]}>₱{item.amount.toLocaleString()}</Text>
              </View>
              <View style={[analyticsSectionStyles.track, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : themeColors.border }]}>
                <View style={[analyticsSectionStyles.bar, { width: `${item.percentage}%`, backgroundColor: themeColors.primary }]} />
              </View>
              <Text style={[analyticsSectionStyles.percentLabel, { color: themeColors.subtext }]}>{item.percentage}% of total spending</Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
};
