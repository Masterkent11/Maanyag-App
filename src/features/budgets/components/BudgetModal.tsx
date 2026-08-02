import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { X, Check, Trash2, PieChart } from 'lucide-react-native';
import { useBudgetStore } from '../store/budget.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CATEGORIES } from '../../../shared/constants/categories';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

import { AuthService } from '../../auth/services/AuthService';

export const BudgetModal: React.FC = () => {
  const { isBudgetModalOpen, selectedBudget, closeBudgetModal, createBudget, updateBudget, deleteBudget } = useBudgetStore();
  const user = useAuth((s) => s.user);
  const { themeColors, isDark } = useAppTheme();

  const [category, setCategory] = useState('Utilities');
  const [monthlyLimit, setMonthlyLimit] = useState('');

  useEffect(() => {
    if (selectedBudget) {
      setCategory(selectedBudget.category);
      setMonthlyLimit(String(selectedBudget.monthlyLimit));
    } else {
      setCategory('Utilities');
      setMonthlyLimit('');
    }
  }, [selectedBudget, isBudgetModalOpen]);

  if (!isBudgetModalOpen) return null;

  const handleSave = async () => {
    const limit = parseFloat(monthlyLimit);
    if (isNaN(limit) || limit <= 0) {
      Alert.alert('Invalid Input', 'Please enter a valid positive monthly limit.');
      return;
    }

    try {
      const activeUser = user || (await AuthService.getCurrentUser());
      if (selectedBudget) {
        await updateBudget(selectedBudget.id, limit, activeUser.id);
        Alert.alert('Budget Updated', `Monthly cap for ${category} set to ₱${limit.toLocaleString()}.`);
      } else {
        await createBudget(activeUser.id, category, limit);
        Alert.alert('Budget Created', `Monthly budget created for ${category}.`);
      }
      closeBudgetModal();
    } catch (err: any) {
      Alert.alert('Error', err?.message || 'Failed saving budget.');
    }
  };

  const handleDelete = async () => {
    if (!selectedBudget) return;
    const activeUser = user || (await AuthService.getCurrentUser());
    Alert.alert('Delete Budget', 'Are you sure you want to remove this budget?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteBudget(selectedBudget.id, activeUser.id);
          closeBudgetModal();
        },
      },
    ]);
  };

  return (
    <Modal visible={isBudgetModalOpen} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.headerRow}>
            <View style={styles.titleRow}>
              <PieChart size={20} color={colors.brand.coral} />
              <Text style={[styles.title, { color: themeColors.text }]}>
                {selectedBudget ? 'Edit Budget' : 'New Monthly Budget'}
              </Text>
            </View>
            <TouchableOpacity onPress={closeBudgetModal} style={styles.closeBtn}>
              <X size={20} color={themeColors.subtext} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.content}>
            <Text style={[styles.label, { color: themeColors.subtext }]}>Select Category</Text>
            <View style={styles.categoryWrap}>
              {CATEGORIES.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setCategory(cat.id)}
                    style={[
                      styles.categoryChip,
                      {
                        backgroundColor: isSelected
                          ? colors.brand.plum
                          : isDark
                          ? 'rgba(255,255,255,0.06)'
                          : '#F5F2F6',
                        borderColor: isSelected ? colors.brand.plum : themeColors.border,
                      },
                    ]}
                  >
                    <Text style={[styles.categoryText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.label, { color: themeColors.subtext }]}>Monthly Spending Cap (₱)</Text>
            <View style={[styles.inputGroup, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5F2F6', borderColor: themeColors.border }]}>
              <Text style={[styles.currencyPrefix, { color: themeColors.subtext }]}>₱</Text>
              <TextInput
                placeholder="0.00"
                placeholderTextColor={themeColors.subtext}
                keyboardType="numeric"
                style={[styles.input, { color: themeColors.text }]}
                value={monthlyLimit}
                onChangeText={setMonthlyLimit}
              />
            </View>

            <View style={styles.actionsRow}>
              {selectedBudget && (
                <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
                  <Trash2 size={20} color={colors.status.danger} />
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={handleSave} style={[styles.saveBtn, { backgroundColor: colors.brand.plum }]}>
                <Check size={20} color="#FFFFFF" />
                <Text style={styles.saveBtnText}>Save Budget</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  card: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    maxHeight: '85%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: '800',
  },
  closeBtn: {
    padding: spacing.xxs,
  },
  content: {
    gap: spacing.sm,
  },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: typography.sizes.xs,
    fontWeight: '600',
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 52,
  },
  currencyPrefix: {
    fontSize: typography.sizes.lg,
    fontWeight: '700',
    marginRight: spacing.xs,
  },
  input: {
    flex: 1,
    fontSize: typography.sizes.lg,
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  deleteBtn: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.status.danger + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtn: {
    flex: 1,
    height: 52,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.md,
    fontWeight: '700',
  },
});
