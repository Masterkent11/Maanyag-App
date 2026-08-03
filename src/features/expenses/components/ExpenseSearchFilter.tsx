import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Search } from 'lucide-react-native';
import { useExpenseStore } from '../store/expense.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CATEGORY_LIST } from '../../../shared/constants/categories';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

export const ExpenseSearchFilter: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const searchQuery = useExpenseStore((s) => s.searchQuery);
  const setSearchQuery = useExpenseStore((s) => s.setSearchQuery);
  const selectedCategory = useExpenseStore((s) => s.selectedCategory);
  const setSelectedCategory = useExpenseStore((s) => s.setSelectedCategory);

  return (
    <View style={styles.container}>
      {/* Search Bar Input */}
      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: isDark ? themeColors.card : '#FFFFFF',
            borderColor: themeColors.border,
          },
        ]}
      >
        <Search size={16} color={themeColors.subtext} />
        <TextInput
          style={[styles.input, { color: themeColors.text }]}
          placeholder="Search expenses by title..."
          placeholderTextColor={themeColors.subtext}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Horizontal Category Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsScroll}
      >
        {CATEGORY_LIST.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.75}
              style={[
                styles.chip,
                isSelected
                  ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                  : {
                      backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F0EDF4',
                      borderColor: 'transparent',
                    },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: isSelected ? '#FFFFFF' : themeColors.text },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    gap: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
    paddingHorizontal: 12,
    borderRadius: radius.full,
    borderWidth: 1,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    paddingVertical: 0,
  },
  chipsScroll: {
    gap: 6,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
