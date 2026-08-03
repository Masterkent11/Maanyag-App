import {
  Zap,
  Droplets,
  ShieldAlert,
  HardHat,
  ShoppingCart,
  Megaphone,
} from 'lucide-react-native';
import { AdvisoryCategory } from './PublicAdvisory';
import { ThemeColors } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';

export interface CategoryVisualConfig {
  Icon: typeof Zap;
  color: string;
  label: string;
}

export class AdvisoryCategoryConfig {
  static getConfig(
    category: AdvisoryCategory | string,
    themeColors: ThemeColors
  ): CategoryVisualConfig {
    switch (category) {
      case 'Power':
        return { Icon: Zap, color: colors.status.warning, label: 'Kuryente' };
      case 'Water':
        return { Icon: Droplets, color: colors.status.info, label: 'Tubig' };
      case 'Alert':
        return { Icon: ShieldAlert, color: colors.status.danger, label: 'Advisories' };
      case 'Road':
        return { Icon: HardHat, color: colors.status.warning, label: 'Kalsada' };
      case 'Grocery':
        return { Icon: ShoppingCart, color: colors.status.success, label: 'Grocery SRP' };
      default:
        return { Icon: Megaphone, color: themeColors.primary, label: 'Lahat' };
    }
  }
}
