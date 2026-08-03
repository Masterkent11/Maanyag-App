import { ChartPoint, ComputedChartPoint } from '../domain/ChartPoint';

/**
 * Maps raw chart data to SVG canvas coordinates (x, y)
 */
export function calculateChartPoints(
  chartData: ChartPoint[],
  svgWidth: number,
  svgHeight: number,
  paddingX: number,
  paddingY: number
): ComputedChartPoint[] {
  if (!chartData || chartData.length === 0) return [];

  const maxValue = Math.max(...chartData.map((d) => d.value), 1);
  const availableWidth = svgWidth - paddingX * 2;
  const availableHeight = svgHeight - paddingY * 2;
  const stepX = chartData.length > 1 ? availableWidth / (chartData.length - 1) : 0;

  return chartData.map((d, i) => {
    const x = paddingX + i * stepX;
    const y = svgHeight - paddingY - (d.value / maxValue) * availableHeight;
    return {
      ...d,
      x,
      y,
    };
  });
}

/**
 * Generates cubic Bezier spline SVG path string for smooth line rendering
 */
export function generateSplinePath(points: ComputedChartPoint[]): string {
  if (!points || points.length < 2) return '';

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cp1x = p0.x + (p1.x - p0.x) / 2;
    const cp1y = p0.y;
    const cp2x = p0.x + (p1.x - p0.x) / 2;
    const cp2y = p1.y;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

/**
 * Generates closed SVG area path for linear gradient fills
 */
export function generateAreaPath(
  linePath: string,
  points: ComputedChartPoint[],
  svgHeight: number,
  paddingY: number
): string {
  if (!linePath || !points || points.length === 0) return '';

  const lastPoint = points[points.length - 1];
  const firstPoint = points[0];
  return `${linePath} L ${lastPoint.x} ${svgHeight - paddingY} L ${firstPoint.x} ${svgHeight - paddingY} Z`;
}
