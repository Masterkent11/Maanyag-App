import { StyleSheet } from 'react-native';
import { ANALYTICS_LAYOUT } from '../utils/analytics.constants';

export const analyticsStyles = StyleSheet.create({
  container: {
    paddingHorizontal: ANALYTICS_LAYOUT.PADDING_HORIZONTAL,
    gap: ANALYTICS_LAYOUT.CARD_SPACING,
    marginBottom: 40,
  },
  card: {
    borderRadius: ANALYTICS_LAYOUT.CARD_RADIUS,
    borderWidth: 1,
    padding: 24,
    gap: 16,
    elevation: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  titleText: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitleText: {
    fontSize: 13,
    fontWeight: '500',
  },
  amountText: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  trendGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trendText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chartContainer: {
    height: ANALYTICS_LAYOUT.CHART_HEIGHT,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
  },
  timeframeGroup: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 4,
    justifyContent: 'space-between',
  },
  timeframePill: {
    minHeight: ANALYTICS_LAYOUT.MIN_TOUCH_TARGET,
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  timeframeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
  },
  categoryAmount: {
    fontSize: 15,
    fontWeight: '700',
  },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 6,
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
  exportRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  exportBtn: {
    minHeight: ANALYTICS_LAYOUT.MIN_TOUCH_TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingHorizontal: 16,
    flex: 1,
    gap: 8,
  },
  exportBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  emptyCard: {
    padding: 32,
    borderRadius: ANALYTICS_LAYOUT.CARD_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
