import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart as PieIcon } from 'lucide-react-native';
import { CategoryBreakdownItem } from '../../domain/CategoryBreakdownItem';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { spacing } from '../../../../shared/theme/spacing';

interface PieChartProps {
  categories: CategoryBreakdownItem[];
  primaryColor: string;
}

export const PieChart: React.FC<PieChartProps> = ({ categories, primaryColor }) => {
  const { themeColors } = useAppTheme();

  const topTwoText = categories.length > 0
    ? `${categories[0]?.category || 'Expenses'} (${categories[0]?.percentage || 0}%)`
    : 'No expenses logged yet';

  return (
    <View style={styles.pieContainer}>
      <View style={[styles.pieCenterWrapper, { backgroundColor: themeColors.surface }]}>
        <PieIcon size={56} color={primaryColor} strokeWidth={1.8} />
      </View>
      <Text style={[styles.pieSummaryText, { color: themeColors.text }]}>Category Distribution</Text>
      <Text style={[styles.pieSubText, { color: themeColors.subtext }]}>
        Top spending: {topTwoText}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  pieContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  pieCenterWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  pieSummaryText: {
    fontSize: 15,
    fontWeight: '700',
  },
  pieSubText: {
    fontSize: 12,
    marginTop: 4,
  },
});
