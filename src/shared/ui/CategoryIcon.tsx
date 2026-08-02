import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Zap,
  Droplets,
  Wifi,
  UtensilsCrossed,
  ShoppingCart,
  ShoppingBag,
  Car,
  HeartPulse,
  GraduationCap,
  Clapperboard,
  Receipt,
} from 'lucide-react-native';
import { colors } from '../theme/colors';

export type BillCategory =
  | 'electricity'
  | 'water'
  | 'internet'
  | 'food'
  | 'grocery'
  | 'shopping'
  | 'transportation'
  | 'healthcare'
  | 'education'
  | 'entertainment'
  | 'subscription'
  | 'general';

const categoryConfig: Record<BillCategory, { Icon: typeof Zap; color: string; bg: string }> = {
  electricity: { Icon: Zap, color: colors.utility.electricity, bg: '#FEF0EB' },
  water: { Icon: Droplets, color: colors.utility.water, bg: '#F3ECF5' },
  internet: { Icon: Wifi, color: colors.utility.internet, bg: '#EDE8EF' },
  food: { Icon: UtensilsCrossed, color: colors.utility.food, bg: '#F3ECF5' },
  grocery: { Icon: ShoppingCart, color: colors.utility.grocery, bg: '#F0EDF1' },
  shopping: { Icon: ShoppingBag, color: colors.brand.mauve, bg: '#F3ECF5' },
  transportation: { Icon: Car, color: colors.utility.transportation, bg: '#FEF0EB' },
  healthcare: { Icon: HeartPulse, color: colors.brand.coral, bg: '#FEF0EB' },
  education: { Icon: GraduationCap, color: colors.brand.plum, bg: '#EDE8EF' },
  entertainment: { Icon: Clapperboard, color: colors.brand.mauve, bg: '#F3ECF5' },
  subscription: { Icon: Clapperboard, color: colors.brand.plum, bg: '#EDE8EF' },
  general: { Icon: Receipt, color: colors.brand.mauve, bg: '#F3ECF5' },
};

const CATEGORY_MAP: Record<string, BillCategory> = {
  Electricity: 'electricity',
  Water: 'water',
  Internet: 'internet',
  Grocery: 'grocery',
  Transportation: 'transportation',
  Food: 'food',
  Shopping: 'shopping',
  Healthcare: 'healthcare',
  Education: 'education',
  Entertainment: 'entertainment',
};

export function categoryToBillCategory(category?: string | null): BillCategory {
  if (!category) return 'general';
  return CATEGORY_MAP[category] ?? 'general';
}

export function inferCategoryFromMerchant(merchant?: string | null): BillCategory {
  if (!merchant) return 'general';
  const name = merchant.toLowerCase();
  if (name.includes('fibeco') || name.includes('meralco') || name.includes('electric')) return 'electricity';
  if (name.includes('water') || name.includes('tubig')) return 'water';
  if (name.includes('pldt') || name.includes('globe') || name.includes('smart') || name.includes('internet')) return 'internet';
  if (name.includes('netflix') || name.includes('spotify') || name.includes('claude') || name.includes('chatgpt')) return 'subscription';
  return 'general';
}

interface CategoryIconProps {
  category: BillCategory | string;
  size?: number;
  compact?: boolean;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ category, size = 18, compact = false }) => {
  const config = categoryConfig[category as BillCategory] ?? categoryConfig.general;
  const { Icon, color, bg } = config;
  const dim = compact ? 36 : 40;

  return (
    <View style={[styles.wrap, { backgroundColor: bg, width: dim, height: dim, borderRadius: dim / 2 }]}>
      <Icon size={size} color={color} strokeWidth={2.2} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
