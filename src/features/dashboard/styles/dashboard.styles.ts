import { StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { elevation } from '../../../shared/theme/elevation';

export const dashboardStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.paper,
  },
  scroll: {
    paddingBottom: 110,
  },

  // Header
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.brand.plum,
    justifyContent: 'center',
    alignItems: 'center',
    ...elevation.sm,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  greet: {
    fontSize: 14,
    color: colors.neutral.gray,
    fontWeight: '500',
  },
  userName: {
    fontSize: 22,
    color: colors.neutral.ink,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.neutral.white,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    justifyContent: 'center',
    alignItems: 'center',
    ...elevation.sm,
  },

  // Hero card
  heroCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    backgroundColor: colors.brand.plum,
    borderRadius: 28,
    padding: 24,
    overflow: 'hidden',
    ...elevation.lg,
  },
  heroGlow: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(239, 135, 103, 0.25)',
  },
  heroGlowSecondary: {
    position: 'absolute',
    bottom: -50,
    left: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(143, 101, 154, 0.2)',
  },
  heroTop: {
    zIndex: 1,
  },
  heroLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroAmountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 8,
  },
  currencySymbol: {
    fontSize: 20,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.85)',
    marginRight: 4,
  },
  heroAmountText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 72,
    marginTop: 24,
    zIndex: 1,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
  },
  bar: {
    width: '72%',
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  activeBar: {
    backgroundColor: colors.brand.coral,
  },
  barLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '500',
    marginTop: 8,
  },
  activeBarLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // Quick stats
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: 12,
    marginBottom: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.neutral.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.neutral.borderLight,
    ...elevation.sm,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 12,
    color: colors.neutral.gray,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.neutral.ink,
    marginTop: 2,
    letterSpacing: -0.2,
  },

  // Sections
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.neutral.ink,
    letterSpacing: -0.2,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllLink: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.brand.mauve,
  },

  // Bills
  billsScrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    gap: 12,
  },
  billChip: {
    width: 156,
    borderRadius: 22,
    padding: 16,
    backgroundColor: colors.neutral.white,
    borderWidth: 1,
    borderColor: colors.neutral.borderLight,
    ...elevation.sm,
  },
  billChipUrgent: {
    borderColor: 'rgba(239, 135, 103, 0.35)',
    backgroundColor: '#FFFAF8',
  },
  billTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.brand.mauve,
    marginTop: 4,
  },
  urgentDot: {
    backgroundColor: colors.brand.coral,
  },
  merchantName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.neutral.ink,
    marginBottom: 2,
  },
  dueText: {
    fontSize: 11.5,
    color: colors.neutral.gray,
    fontWeight: '500',
  },
  urgentDueText: {
    color: colors.brand.coral,
    fontWeight: '700',
  },
  billAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.neutral.ink,
    marginTop: 10,
    letterSpacing: -0.3,
  },

  // Receipt list
  listWrap: {
    backgroundColor: colors.neutral.white,
    marginHorizontal: spacing.lg,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.neutral.borderLight,
    paddingVertical: 4,
    paddingHorizontal: 4,
    ...elevation.sm,
  },
  dayLabel: {
    fontSize: 12,
    color: colors.neutral.gray,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: 14,
    marginBottom: 6,
    marginLeft: 12,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 2,
    borderRadius: 16,
  },
  rowMid: {
    flex: 1,
    marginLeft: 12,
  },
  mName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.neutral.ink,
  },
  mCat: {
    fontSize: 12.5,
    color: colors.neutral.gray,
    marginTop: 2,
  },
  rowRight: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  rowAmt: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.neutral.ink,
  },
  rowRef: {
    fontSize: 11,
    color: colors.neutral.gray,
    marginTop: 2,
  },
});
