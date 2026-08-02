import { ViewStyle } from 'react-native';
import { shadows } from './shadows';

export const elevation: Record<'none' | 'sm' | 'md' | 'lg' | 'xl', ViewStyle> = {
  none: {
    shadowOpacity: 0,
    elevation: 0,
  },
  sm: shadows.xs,
  md: shadows.sm,
  lg: shadows.md,
  xl: shadows.lg,
};
