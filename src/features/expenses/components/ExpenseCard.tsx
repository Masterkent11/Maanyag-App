import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronRight, Zap, Droplets, ShoppingCart, Globe, Car, Heart, GraduationCap, Film, Tag } from 'lucide-react-native';
import { Expense } from '../domain/Expense';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';

const CATEGORY_ICON_MAP: Record<string, any> = {
  Electricity: Zap,
  Water: Droplets,
  Grocery: ShoppingCart,
  Internet: Globe,
  Transportation: Car,
  Healthcare: Heart,
  Education: GraduationCap,
  Entertainment: Film,
};

export const ExpenseCard: React.FC<{ item: Expense }> = ({ item }) => {
  const { themeColors, isDark } = useAppTheme();
  const IconComp = CATEGORY_ICON_MAP[item.category] || Tag;

  return (
    <TouchableOpacity
      style={[
        styles.cardContainer,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: themeColors.border,
        },
      ]}
      activeOpacity={0.8}
    >
      <View style={[styles.iconWrap, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}>
        <IconComp size={18} color={themeColors.primary} />
      </View>

      <View style={styles.midCol}>
        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: 'rgba(143,101,154,0.12)' }]}>
            <Text style={[styles.badgeText, { color: themeColors.primary }]}>{item.category}</Text>
          </View>
          {item.isUtility && (
            <View style={[styles.badge, { backgroundColor: 'rgba(239,135,103,0.12)' }]}>
              <Text style={[styles.badgeText, { color: themeColors.accent }]}>Utility</Text>
            </View>
          )}
        </View>
        <Text style={[styles.title, { color: themeColors.text }]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={[styles.dateText, { color: themeColors.subtext }]}>{item.date}</Text>
      </View>

      <View style={styles.rightCol}>
        <Text style={[styles.amountText, { color: themeColors.text }]}>
          ₱{item.amount.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
        </Text>
        <ChevronRight size={14} color={themeColors.subtext} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: 10,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  midCol: {
    flex: 1,
    gap: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
  },
  title: {
    fontSize: 13,
    fontWeight: '800',
  },
  dateText: {
    fontSize: 10,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  amountText: {
    fontSize: 13,
    fontWeight: '800',
  },
});
