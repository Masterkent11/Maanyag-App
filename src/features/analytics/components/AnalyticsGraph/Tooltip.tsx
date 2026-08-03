import React from 'react';
import { View, Text } from 'react-native';
import { ComputedChartPoint } from '../../domain/ChartPoint';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { tooltipStyles } from '../../styles/tooltip.styles';

interface TooltipProps {
  activePoint: ComputedChartPoint | null;
  primaryColor: string;
}

export const Tooltip: React.FC<TooltipProps> = ({ activePoint, primaryColor }) => {
  const { isDark, themeColors } = useAppTheme();

  if (!activePoint) return null;

  return (
    <View
      style={[
        tooltipStyles.tooltipBadge,
        {
          left: activePoint.x - 36,
          top: activePoint.y - 44,
          borderColor: primaryColor,
          backgroundColor: isDark ? themeColors.card : themeColors.surface,
        },
      ]}
    >
      <Text style={[tooltipStyles.tooltipValue, { color: primaryColor }]}>
        ₱{activePoint.value.toLocaleString()}
      </Text>
      <View style={[tooltipStyles.tooltipArrow, { borderTopColor: primaryColor }]} />
    </View>
  );
};
