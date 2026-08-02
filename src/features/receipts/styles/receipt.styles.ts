import { StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { elevation } from '../../../shared/theme/elevation';

export const receiptStyles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.brand.plum,
    justifyContent: 'center',
    alignItems: 'center',
    ...elevation.sm,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },

  searchBox: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },

  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 110,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    gap: 12,
    ...elevation.sm,
  },
  cardBody: {
    flex: 1,
  },
  cardRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  merchant: {
    fontSize: 15,
    fontWeight: '600',
  },
  sub: {
    fontSize: 12,
    marginTop: 2,
  },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  syncText: {
    fontSize: 11,
    fontWeight: '600',
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },

  modalContainer: { flex: 1 },
  modalScroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  modalSub: {
    fontSize: 13,
    marginTop: 4,
  },
  modalClose: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: spacing.lg,
    ...elevation.sm,
  },
  detailAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.brand.plum,
    letterSpacing: -0.5,
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: spacing.md,
    alignItems: 'flex-start',
  },
  detailRowText: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: colors.brand.mauve,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  detailMono: {
    fontSize: 11,
    lineHeight: 16,
  },
  ocrBox: {
    padding: spacing.sm,
    borderRadius: 12,
    marginTop: 4,
  },
});
