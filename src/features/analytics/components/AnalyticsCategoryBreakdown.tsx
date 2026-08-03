import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdown';

interface AnalyticsCategoryBreakdownProps {
  categories: CategoryBreakdownItem[];
}

export const AnalyticsCategoryBreakdown: React.FC<AnalyticsCategoryBreakdownProps> = ({
  categories,
}) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Category Breakdown</Text>
      <View style={styles.breakdownWrap}>
        {categories.length === 0 ? (
          <Text style={[styles.emptyText, { color: themeColors.subtext }]}>
            No spending records for this period.
          </Text>
        ) : (
          categories.map((item) => (
            <View
              key={item.category}
              style={[
                styles.catCard,
                {
                  backgroundColor: isDark ? themeColors.card : '#FFFFFF',
                  borderColor: themeColors.border,
                },
              ]}
            >
              <View style={styles.catHeader}>
                <Text style={[styles.catName, { color: themeColors.text }]}>{item.category}</Text>
                <Text style={[styles.catAmt, { color: themeColors.text }]}>
                  ₱{item.amount.toLocaleString('en-PH')}
                </Text>
              </View>
              <View
                style={[
                  styles.track,
                  { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F0EDF1' },
                ]}
              >
                <View
                  style={[
                    styles.bar,
                    {
                      width: `${Math.min(item.percentage, 100)}%`,
                      backgroundColor: themeColors.accent,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.percentLabel, { color: themeColors.subtext }]}>
                {item.percentage}% of total spending
              </Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  emptyText: {
    fontSize: 12,
    paddingVertical: 6,
  },
  breakdownWrap: {
    gap: 8,
  },
  catCard: {
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: 4,
  },
  catHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catName: {
    fontSize: 12,
    fontWeight: '700',
  },
  catAmt: {
    fontSize: 12,
    fontWeight: '800',
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 4,
  },
  bar: {
    height: '100%',
    borderRadius: 3,
  },
  percentLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
});
