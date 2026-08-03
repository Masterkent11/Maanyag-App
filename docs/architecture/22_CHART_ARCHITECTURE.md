# 22 — CHART ARCHITECTURE & ANALYTICS VISUALIZATION

## Purpose
This document defines the chart architecture, data transformation pipeline, layout containment rules, and multi-view chart state management for the Analytics feature.

## Scope
Applies to `react-native-wagmi-charts`, SVG charts (`react-native-svg`), and all visual charts rendered in `src/features/analytics/components/`.

## High-Level Chart Pipeline Architecture

```
[ Domain Expense Models ]
           |
           v
[ AnalyticsCalculator Service ] -> Computes summary, total, trend points, & breakdown
           |
           v
[ AnalyticsMapper Utility ] ------> Maps ChartPoints to Wagmi dataset [{ timestamp, value }]
           |
           v
[ SpendingTrendChart Component ] -> Renders Line, Bar, or Pie chart bounded by layout constraints
```

## Mandatory Chart Visualization Rules

1. **Separation of Computation and Rendering**:
   - Chart data calculations (sums, averages, spline calculations, percentages) MUST occur inside `AnalyticsCalculator.ts` or `AnalyticsMapper.ts`.
   - Visual components (`SpendingTrendChart.tsx`) MUST ONLY render mapped dataset arrays.
2. **Container Containment Guarantee**:
   - Charts MUST fit inside their parent card container without overflowing horizontal screen bounds.
   - Dynamic chart width MUST be derived using `useWindowDimensions()` minus card and screen padding.
3. **Interactive Crosshair & Tooltip Safety**:
   - Wagmi `LineChart.CursorCrosshair` requires `GestureHandlerRootView` wrapping at the root screen layer (`src/app/_layout.tsx`).

## Dynamic Width Bounding Calculation Example

```typescript
// src/features/analytics/components/SpendingTrendChart.tsx (Excerpt)
const { width: screenWidth } = useWindowDimensions();
const cardPadding = 32;
const screenPadding = 32;
const innerChartWidth = Math.max(screenWidth - screenPadding - cardPadding, 260);
const chartHeight = 160;
```

## Multi-View Chart Switcher Pattern
The chart component supports 3 distinct visual modes (`Line`, `Bar`, `Pie`):
- **Line Chart**: Powered by `react-native-wagmi-charts` (`LineChartProvider`, `LineChart.Path`, `LineChart.CursorCrosshair`, `LineChart.Tooltip`).
- **Bar Chart**: Powered by `react-native-svg` (`Svg`, `Rect`, `LinearGradient`, `SvgText`) rendering responsive vertical SVG comparison bars.
- **Pie Chart**: Visual category distribution legend with category percentage indicators.

## Allowed
- Utilizing `react-native-wagmi-charts` for smooth animated line rendering.
- Utilizing `react-native-svg` for custom bar and donut chart graphics.
- Formatting X-axis timestamp labels using `analytics.mapper.ts`.

## Forbidden
- ❌ **No Overflowing Layouts**: Never render fixed-width SVG elements (e.g. `width={500}`) that extend past the phone screen border.
- ❌ **No In-Component Math**: Never compute category percentage totals directly inside SVG rendering loops.

## Best Practices
- Provide clean empty state rendering (`EmptyAnalytics.tsx`) when zero expense records exist for the selected timeframe.
- Ensure crosshair tooltips display currency-formatted values cleanly.

## Common Mistakes
- Hardcoding static pixel chart widths (`width: 380`), causing severe horizontal overflow on smaller devices (e.g. iPhone SE).
- Recalculating chart point arrays inside render without memoization or UseCase mapping.

## Enterprise Recommendations
Centralize dataset mapping in `AnalyticsMapper.ts`. This ensures that if the chart rendering library is updated or swapped in the future, domain models remain completely untouched.
