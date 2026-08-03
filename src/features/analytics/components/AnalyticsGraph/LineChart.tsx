import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Circle, Line as SvgLine, Defs, LinearGradient, Stop, G, Text as SvgText } from 'react-native-svg';
import { ComputedChartPoint } from '../../domain/ChartPoint';
import { Tooltip } from './Tooltip';
import { CHART_DIMENSIONS } from '../../utils/analytics.constants';
import { generateSplinePath, generateAreaPath } from '../../utils/chart.utils';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { analyticsGraphStyles } from '../../styles/analyticsGraph.styles';

interface LineChartProps {
  points: ComputedChartPoint[];
  selectedIndex: number | null;
  onSelectPoint: (index: number) => void;
  primaryColor: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  points,
  selectedIndex,
  onSelectPoint,
  primaryColor,
}) => {
  const { themeColors } = useAppTheme();
  const { SVG_WIDTH, SVG_HEIGHT, PADDING_Y } = CHART_DIMENSIONS;

  const linePath = generateSplinePath(points);
  const areaPath = generateAreaPath(linePath, points, SVG_HEIGHT, PADDING_Y);

  const activePoint = selectedIndex !== null && points[selectedIndex] ? points[selectedIndex] : points[0] || null;

  return (
    <View style={analyticsGraphStyles.chartWrapper}>
      <Svg width="100%" height={SVG_HEIGHT} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
        <Defs>
          <LinearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={primaryColor} stopOpacity="0.35" />
            <Stop offset="100%" stopColor={primaryColor} stopOpacity="0.02" />
          </LinearGradient>
        </Defs>

        {/* Gradient Fill */}
        <Path d={areaPath} fill="url(#lineGrad)" />

        {/* Smooth Spline Curve */}
        <Path d={linePath} fill="none" stroke={primaryColor} strokeWidth="3" />

        {/* Dashed vertical guide line */}
        {activePoint && (
          <SvgLine
            x1={activePoint.x}
            y1={activePoint.y}
            x2={activePoint.x}
            y2={SVG_HEIGHT - PADDING_Y}
            stroke={themeColors.subtext}
            strokeWidth="1.5"
            strokeDasharray="4,4"
          />
        )}

        {/* Point Markers */}
        {points.map((p, i) => {
          const isSelected = i === selectedIndex;
          return (
            <G key={i} onPress={() => onSelectPoint(i)}>
              <Circle
                cx={p.x}
                cy={p.y}
                r={isSelected ? CHART_DIMENSIONS.POINT_RADIUS_ACTIVE : CHART_DIMENSIONS.POINT_RADIUS_NORMAL}
                fill={isSelected ? primaryColor : themeColors.surface}
                stroke={primaryColor}
                strokeWidth={isSelected ? '3' : '2'}
              />
            </G>
          );
        })}

        {/* X-Axis Labels */}
        {points.map((p, i) => {
          const isSelected = i === selectedIndex;
          return (
            <SvgText
              key={`lbl_${i}`}
              x={p.x}
              y={SVG_HEIGHT - 8}
              fontSize="12"
              fontWeight={isSelected ? '700' : '500'}
              fill={isSelected ? primaryColor : themeColors.subtext}
              textAnchor="middle"
            >
              {p.label}
            </SvgText>
          );
        })}
      </Svg>

      <Tooltip activePoint={activePoint} primaryColor={primaryColor} />
    </View>
  );
};
