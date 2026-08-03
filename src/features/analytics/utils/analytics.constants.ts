export const CHART_DIMENSIONS = {
  SVG_WIDTH: 320,
  SVG_HEIGHT: 160,
  PADDING_X: 24,
  PADDING_Y: 30,
  BAR_WIDTH: 22,
  TOOLTIP_WIDTH: 72,
  TOOLTIP_HEIGHT: 28,
  POINT_RADIUS_NORMAL: 4,
  POINT_RADIUS_ACTIVE: 7,
} as const;

export const TIMEFRAME_OPTIONS = ['Day', 'Week', 'Month', 'Year'] as const;
export const CHART_TYPE_OPTIONS = ['Line', 'Bar', 'Pie'] as const;
