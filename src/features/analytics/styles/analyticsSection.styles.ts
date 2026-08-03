import { StyleSheet } from 'react-native';
import { spacing } from '../../../shared/theme/spacing';
import { radius } from '../../../shared/theme/radius';
import { typography } from '../../../shared/theme/typography';

export const analyticsSectionStyles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  heroCard: {
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.xs,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroSub: {
    fontSize: typography.sizes.xs,
  },
  heroAmount: {
    fontSize: typography.sizes.xxl,
    fontWeight: '800',
    marginTop: 2,
  },
  exportGroup: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  trendText: {
    fontSize: typography.sizes.xs,
    flex: 1,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  breakdownWrap: {
    gap: spacing.xs,
  },
  catCard: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.xxs,
  },
  catHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  catName: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  catAmt: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 4,
  },
  bar: {
    height: '100%',
    borderRadius: 3,
  },
  percentLabel: {
    fontSize: 10,
    marginTop: 2,
  },
});
