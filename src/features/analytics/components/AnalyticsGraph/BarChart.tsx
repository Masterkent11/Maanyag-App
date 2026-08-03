import React from 'react';
import { View } from 'react-native';
import Svg, { Rect, G, Text as SvgText } from 'react-native-svg';
import { ComputedChartPoint } from '../../domain/ChartPoint';
import { CHART_DIMENSIONS } from '../../utils/analytics.constants';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { analyticsGraphStyles } from '../../styles/analyticsGraph.styles';

interface BarChartProps {
  points: ComputedChartPoint[];
  selectedIndex: number | null;
  onSelectPoint: (index: number) => void;
  primaryColor: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  points,
  selectedIndex,
  onSelectPoint,
  primaryColor,
}) => {
  const { themeColors, isDark } = useAppTheme();
  const { SVG_WIDTH, SVG_HEIGHT, PADDING_Y, BAR_WIDTH } = CHART_DIMENSIONS;

  return (
    <View style={analyticsGraphStyles.chartWrapper}>
      <Svg width="100%" height={SVG_HEIGHT} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
        {points.map((p, i) => {
          const barHeight = SVG_HEIGHT - PADDING_Y - p.y;
          const isSelected = i === selectedIndex;
          const barFill = isSelected ? primaryColor : isDark ? 'rgba(255,255,255,0.15)' : themeColors.border;

          return (
            <G key={i} onPress={() => onSelectPoint(i)}>
              <Rect
                x={p.x - BAR_WIDTH / 2}
                y={p.y}
                width={BAR_WIDTH}
                height={Math.max(barHeight, 4)}
                rx={6}
                fill={barFill}
              />
              <SvgText
                x={p.x}
                y={SVG_HEIGHT - 8}
                fontSize="12"
                fontWeight={isSelected ? '700' : '500'}
                fill={isSelected ? primaryColor : themeColors.subtext}
                textAnchor="middle"
              >
                {p.label}
              </SvgText>
            </G>
          );
        })}
      </Svg>
    </View>
  );
};
