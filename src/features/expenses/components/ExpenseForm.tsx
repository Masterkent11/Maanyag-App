import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Tag } from 'lucide-react-native';
import { createExpenseSchema, CreateExpenseFormData } from '../validation/expenseSchema';
import { ExpenseAmountField } from './ExpenseAmountField';
import { ExpenseDateField } from './ExpenseDateField';
import { ExpenseInvoicePicker } from './ExpenseInvoicePicker';
import { ExpenseFooter } from './ExpenseFooter';
import { useInvoicePicker } from '../hooks/useInvoicePicker';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CategoryType } from '../domain/Expense';
import { spacing } from '../../../shared/theme/spacing';

const CATEGORIES: CategoryType[] = [
  'Electricity',
  'Water',
  'Internet',
  'Grocery',
  'Food',
  'Transportation',
  'Shopping',
  'Healthcare',
  'Education',
  'Entertainment',
  'Others',
];

interface ExpenseFormProps {
  onSubmitForm: (data: CreateExpenseFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ onSubmitForm, onCancel, isLoading = false }) => {
  const { themeColors } = useAppTheme();

  const {
    attachment,
    pickerError,
    isPickerOpen,
    setIsPickerOpen,
    clearAttachment,
    pickFromCamera,
    pickFromGallery,
    pickFromDocuments,
  } = useInvoicePicker();

  const todayStr = new Date().toISOString().split('T')[0];

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateExpenseFormData>({
    resolver: zodResolver(createExpenseSchema),
    defaultValues: {
      title: '',
      amount: '',
      date: todayStr,
      category: 'Electricity',
      isUtility: true,
      attachment: null,
    },
  });

  const selectedCategory = watch('category');

  const onValidSubmit = (data: CreateExpenseFormData) => {
    onSubmitForm({
      ...data,
      attachment: attachment ? { ...attachment } : null,
    });
  };

  return (
    <View style={[styles.cardContainer, { backgroundColor: themeColors.card }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.cardContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. NAME Field */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.sectionLabel, { color: themeColors.subtext }]}>NAME</Text>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, value } }) => (
              <View style={[styles.nameInputBox, { backgroundColor: themeColors.bg, borderColor: errors.title ? '#E74C3C' : themeColors.border }]}>
                <View style={styles.nameLeftRow}>
                  <View style={[styles.brandIconCircle, { backgroundColor: themeColors.primary }]}>
                    <Tag size={16} color="#FFFFFF" />
                  </View>
                  <TextInput
                    style={[styles.nameTextInput, { color: themeColors.text }]}
                    placeholder="e.g. FIBECO Electricity Bill"
                    placeholderTextColor={themeColors.subtext}
                    value={value}
                    onChangeText={onChange}
                  />
                </View>
              </View>
            )}
          />
          {errors.title ? <Text style={styles.errorText}>{errors.title.message}</Text> : null}
        </View>

        {/* Category Chips for Fast Selection */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.sectionLabel, { color: themeColors.subtext }]}>CATEGORY</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: isSelected ? themeColors.primary : themeColors.bg,
                      borderColor: isSelected ? themeColors.primary : themeColors.border,
                    },
                  ]}
                  onPress={() => {
                    setValue('category', cat);
                    setValue('isUtility', ['Electricity', 'Water', 'Internet'].includes(cat));
                  }}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.chipText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>{cat}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* 2. AMOUNT Field */}
        <Controller
          control={control}
          name="amount"
          render={({ field: { onChange, value } }) => (
            <ExpenseAmountField value={value} onChangeText={onChange} error={errors.amount?.message} />
          )}
        />

        {/* 3. DATE Field */}
        <Controller
          control={control}
          name="date"
          render={({ field: { onChange, value } }) => (
            <ExpenseDateField value={value} onChangeDate={onChange} error={errors.date?.message} />
          )}
        />

        {/* 4. INVOICE Field */}
        <ExpenseInvoicePicker
          attachment={attachment}
          pickerError={pickerError}
          isModalVisible={isPickerOpen}
          onOpenModal={() => setIsPickerOpen(true)}
          onCloseModal={() => setIsPickerOpen(false)}
          onPickCamera={pickFromCamera}
          onPickGallery={pickFromGallery}
          onPickDocuments={pickFromDocuments}
          onRemoveAttachment={clearAttachment}
        />

        {/* 5. Save & Cancel CTAs */}
        <ExpenseFooter onSave={handleSubmit(onValidSubmit)} onCancel={onCancel} loading={isLoading} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -30,
  },
  cardContent: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 40,
  },
  fieldGroup: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  nameInputBox: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  nameLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  brandIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  nameTextInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    padding: 0,
  },
  chipRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 8,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 12,
    color: '#E74C3C',
    marginTop: 4,
    marginLeft: 4,
  },
});
