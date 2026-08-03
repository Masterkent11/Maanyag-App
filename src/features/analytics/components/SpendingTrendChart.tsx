import React, { useState } from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions, StyleSheet, Modal } from 'react-native';
import { LineChartProvider, LineChart } from 'react-native-wagmi-charts';
import Svg, { Rect, G, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { ChevronDown, TrendingUp, BarChart2, PieChart as PieIcon } from 'lucide-react-native';
import { WagmiChartDataPoint } from '../utils/analytics.mapper';
import { CategoryBreakdownItem } from '../domain/CategoryBreakdown';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';

export type ChartViewMode = 'Line' | 'Bar' | 'Pie';

interface SpendingTrendChartProps {
  data: WagmiChartDataPoint[];
  labels?: string[];
  categories?: CategoryBreakdownItem[];
}

export const SpendingTrendChart: React.FC<SpendingTrendChartProps> = ({ data, labels = [], categories = [] }) => {
  const { themeColors, isDark } = useAppTheme();
  const { width: screenWidth } = useWindowDimensions();
  const [viewMode, setViewMode] = useState<ChartViewMode>('Line');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);

  const primaryColor = themeColors.primary;
  const cardPadding = 32;
  const screenPadding = 32;
  const innerChartWidth = Math.max(screenWidth - screenPadding - cardPadding, 260);
  const chartHeight = 160;

  const chartData = data && data.length > 0 ? data : [{ timestamp: Date.now(), value: 0 }];
  const maxVal = Math.max(...chartData.map((d) => d.value), 10);

  // Compute month labels for X-axis
  const axisLabels = labels.length > 0 ? labels : chartData.map((d) => {
    const dateObj = new Date(d.timestamp);
    return dateObj.toLocaleDateString('en-US', { month: 'short' });
  });

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      {/* Header: Title + View Mode Selector (Line | Bar | Pie) */}
      <View style={styles.headerRow}>
        <Text style={[styles.subtitleText, { color: themeColors.subtext }]}>
          {viewMode === 'Line' && 'Spending Trend'}
          {viewMode === 'Bar' && 'Period Comparison'}
          {viewMode === 'Pie' && 'Category Breakdown'}
        </Text>

        <TouchableOpacity
          style={[styles.dropdownBtn, { borderColor: themeColors.border, backgroundColor: themeColors.surface }]}
          onPress={() => setIsModalOpen(true)}
          activeOpacity={0.75}
        >
          <Text style={[styles.dropdownText, { color: themeColors.text }]}>{viewMode} Chart</Text>
          <ChevronDown size={14} color={themeColors.subtext} />
        </TouchableOpacity>
      </View>

      {/* 1. LINE CHART MODE (react-native-wagmi-charts bounded + X-axis month labels) */}
      {viewMode === 'Line' && (
        <View style={styles.chartWrapper}>
          <LineChartProvider data={chartData}>
            <LineChart height={chartHeight} width={innerChartWidth}>
              <LineChart.Path color={primaryColor} width={3}>
                <LineChart.Gradient color={primaryColor} opacity={0.25} />
              </LineChart.Path>
              <LineChart.CursorCrosshair color={primaryColor}>
                <LineChart.Tooltip
                  style={{
                    backgroundColor: isDark ? '#1F1A28' : '#FFFFFF',
                    borderRadius: 10,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    elevation: 6,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.15,
                    shadowRadius: 8,
                  }}
                >
                  <LineChart.PriceText style={{ color: primaryColor, fontWeight: '800', fontSize: 13 }} />
                </LineChart.Tooltip>
              </LineChart.CursorCrosshair>
            </LineChart>
          </LineChartProvider>

          {/* Horizontal X-Axis Month Labels matching screenshot e.g. Mar, Apr, May, Jun, Jul, Aug, Sep */}
          <View style={styles.labelsRow}>
            {axisLabels.map((lbl, i) => (
              <Text key={i} style={[styles.axisLabel, { color: themeColors.subtext }]}>
                {lbl}
              </Text>
            ))}
          </View>
        </View>
      )}

      {/* 2. BAR CHART MODE (Responsive vertical SVG bars) */}
      {viewMode === 'Bar' && (
        <View style={styles.chartWrapper}>
          <Svg width={innerChartWidth} height={chartHeight + 30} viewBox={`0 0 ${innerChartWidth} ${chartHeight + 30}`}>
            <Defs>
              <LinearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor={primaryColor} stopOpacity="1" />
                <Stop offset="100%" stopColor={primaryColor} stopOpacity="0.4" />
              </LinearGradient>
            </Defs>

            {chartData.map((d, i) => {
              const barCount = chartData.length;
              const barWidth = Math.min(Math.floor((innerChartWidth - 40) / barCount), 28);
              const step = innerChartWidth / barCount;
              const x = step * i + step / 2 - barWidth / 2;
              const barH = (d.value / maxVal) * (chartHeight - 30);
              const y = chartHeight - 20 - barH;
              const isSelected = activeBarIndex === i;
              const labelStr = axisLabels[i] || '';

              return (
                <G key={i} onPress={() => setActiveBarIndex(i)}>
                  <Rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={Math.max(barH, 4)}
                    rx={6}
                    fill={isSelected ? primaryColor : 'url(#barGrad)'}
                  />
                  <SvgText
                    x={x + barWidth / 2}
                    y={chartHeight + 15}
                    fontSize="11"
                    fontWeight={isSelected ? '700' : '500'}
                    fill={isSelected ? primaryColor : themeColors.subtext}
                    textAnchor="middle"
                  >
                    {labelStr}
                  </SvgText>
                </G>
              );
            })}
          </Svg>
        </View>
      )}

      {/* 3. PIE / DONUT CHART MODE */}
      {viewMode === 'Pie' && (
        <View style={styles.pieWrapper}>
          <View style={[styles.pieIconCircle, { backgroundColor: themeColors.surface }]}>
            <PieIcon size={48} color={primaryColor} strokeWidth={2} />
          </View>
          <Text style={[styles.pieTitle, { color: themeColors.text }]}>Category Distribution</Text>

          {categories.length === 0 ? (
            <Text style={[styles.pieSubText, { color: themeColors.subtext }]}>No category records available.</Text>
          ) : (
            <View style={styles.legendContainer}>
              {categories.slice(0, 4).map((cat) => (
                <View key={cat.category} style={styles.legendItem}>
                  <View style={[styles.dot, { backgroundColor: primaryColor }]} />
                  <Text style={[styles.legendText, { color: themeColors.text }]}>
                    {cat.category}: <Text style={{ fontWeight: '700' }}>₱{cat.amount.toLocaleString()}</Text> ({cat.percentage}%)
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}

      {/* Chart View Switcher Modal */}
      <Modal visible={isModalOpen} transparent animationType="fade" onRequestClose={() => setIsModalOpen(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setIsModalOpen(false)}>
          <View style={[styles.modalCard, { backgroundColor: themeColors.card }]}>
            <Text style={[styles.modalTitle, { color: themeColors.text }]}>Select Chart View</Text>

            {(['Line', 'Bar', 'Pie'] as ChartViewMode[]).map((mode) => (
              <TouchableOpacity
                key={mode}
                style={[styles.optionRow, viewMode === mode && { backgroundColor: themeColors.surface }]}
                onPress={() => {
                  setViewMode(mode);
                  setIsModalOpen(false);
                }}
              >
                {mode === 'Line' && <TrendingUp size={18} color={primaryColor} />}
                {mode === 'Bar' && <BarChart2 size={18} color={primaryColor} />}
                {mode === 'Pie' && <PieIcon size={18} color={primaryColor} />}
                <Text style={[styles.optionText, { color: themeColors.text }]}>{mode} Chart</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  subtitleText: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  dropdownText: {
    fontSize: 12,
    fontWeight: '600',
  },
  chartWrapper: {
    width: '100%',
    overflow: 'hidden',
    alignItems: 'center',
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 12,
    marginTop: 8,
  },
  axisLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  pieWrapper: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: 6,
  },
  pieIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  pieTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  pieSubText: {
    fontSize: 12,
  },
  legendContainer: {
    width: '100%',
    marginTop: 8,
    gap: 6,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: 240,
    borderRadius: 20,
    padding: 16,
    gap: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    gap: 10,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
