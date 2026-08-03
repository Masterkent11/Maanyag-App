import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';

export type PeriodType = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';

interface AnalyticsTimeframeBarProps {
  period: PeriodType;
  onSelectPeriod: (period: PeriodType) => void;
}

export const AnalyticsTimeframeBar: React.FC<AnalyticsTimeframeBarProps> = ({
  period,
  onSelectPeriod,
}) => {
  const { themeColors, isDark } = useAppTheme();
  const periods: PeriodType[] = ['Daily', 'Weekly', 'Monthly', 'Yearly'];

  return (
    <View
      style={[
        styles.periodRow,
        { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F0EDF1' },
      ]}
    >
      {periods.map((p) => {
        const isActive = period === p;
        return (
          <TouchableOpacity
            key={p}
            onPress={() => onSelectPeriod(p)}
            style={[
              styles.periodBtn,
              isActive && { backgroundColor: themeColors.primary },
            ]}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.periodText,
                { color: isActive ? '#FFFFFF' : themeColors.subtext },
              ]}
            >
              {p}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  periodRow: {
    flexDirection: 'row',
    borderRadius: radius.md,
    padding: 3,
    gap: 4,
  },
  periodBtn: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  periodText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
