import { StyleSheet } from 'react-native';
import { spacing } from '../../../shared/theme/spacing';

export const chartDropdownStyles = StyleSheet.create({
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  dropdownText: {
    fontSize: 13,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: 260,
    borderRadius: 20,
    padding: spacing.md,
    gap: spacing.xs,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 12,
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});
