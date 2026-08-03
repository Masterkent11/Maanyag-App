import { StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { elevation } from '../../../shared/theme/elevation';

export const expenseStyles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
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
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.brand.coral,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    ...elevation.sm,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },

  searchContainer: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },

  categoryBar: {
    marginBottom: spacing.sm,
  },
  categoryList: {
    paddingHorizontal: spacing.md,
    gap: 8,
  },
  catTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    ...elevation.sm,
  },
  catTabText: {
    fontWeight: '600',
    fontSize: 13,
  },

  listContent: {
    paddingHorizontal: spacing.md,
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
  tagRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 4,
  },
  expTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  expDate: {
    fontSize: 12,
    marginTop: 2,
  },
  expAmount: {
    fontSize: 15,
    fontWeight: '700',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 2, 22, 0.55)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    padding: spacing.md,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    ...elevation.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: '800',
  },
  modalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xs,
    fontSize: 15,
  },
  errorText: {
    color: colors.utility.danger,
    fontSize: 11,
    marginBottom: spacing.xs,
    marginLeft: 2,
  },
  modalBtnRow: {
    flexDirection: 'row',
    marginTop: spacing.md,
  },
});
