import { StyleSheet } from 'react-native';
import { spacing } from '../../../shared/theme/spacing';

export const analyticsGraphStyles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  chartWrapper: {
    position: 'relative',
    height: 170,
    justifyContent: 'center',
  },
});
