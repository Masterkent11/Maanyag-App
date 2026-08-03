import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Timeframe } from '../../domain/AnalyticsSummary';
import { TIMEFRAME_OPTIONS } from '../../utils/analytics.constants';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';

interface TimeframeSelectorProps {
  timeframe: Timeframe;
  onSelectTimeframe: (tf: Timeframe) => void;
  primaryColor: string;
}

export const TimeframeSelector: React.FC<TimeframeSelectorProps> = ({
  timeframe,
  onSelectTimeframe,
  primaryColor,
}) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={[styles.timeframeGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : themeColors.surface }]}>
      {TIMEFRAME_OPTIONS.map((tf) => {
        const isActive = timeframe === tf;
        return (
          <TouchableOpacity
            key={tf}
            onPress={() => onSelectTimeframe(tf as Timeframe)}
            style={[
              styles.tfBtn,
              isActive && { backgroundColor: primaryColor },
            ]}
            activeOpacity={0.8}
          >
            <Text style={[styles.tfText, { color: isActive ? '#FFFFFF' : themeColors.subtext }]}>{tf}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  timeframeGroup: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 3,
  },
  tfBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  tfText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
