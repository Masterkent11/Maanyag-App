import React, { useEffect } from 'react';
import { View, Text, Modal, SafeAreaView, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { X, AlertTriangle } from 'lucide-react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reviewReceiptSchema, ReviewReceiptFormData } from '../validation/reviewSchema';
import { useScannerStore } from '../store/scanner.store';
import { useScanPipelineMutation } from '../hooks/useScanPipelineMutation';
import { useAuth } from '../../auth/hooks/useAuth';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { Button } from '../../../shared/ui/Button';
import { Badge } from '../../../shared/ui/Badge';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { scannerStyles } from '../styles/scanner.styles';
import { spacing } from '../../../shared/theme/spacing';
import { useRouter } from 'expo-router';

export const ReceiptReviewModal: React.FC = () => {
  const { themeColors } = useAppTheme();
  const user = useAuth((s) => s.user);
  const router = useRouter();
  const reviewData = useScannerStore((s) => s.reviewData);
  const clearScan = useScannerStore((s) => s.clearScan);

  const { confirmSaveMutation } = useScanPipelineMutation();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ReviewReceiptFormData>({
    resolver: zodResolver(reviewReceiptSchema),
    defaultValues: {
      merchant: '',
      amount: '',
      referenceNumber: '',
      dueDate: '',
      category: 'Electricity',
    },
  });

  useEffect(() => {
    if (reviewData) {
      setValue('merchant', reviewData.parsed.merchant || '');
      setValue('amount', reviewData.parsed.amount ? reviewData.parsed.amount.toString() : '');
      setValue('referenceNumber', reviewData.parsed.referenceNumber || '');
      setValue('dueDate', reviewData.parsed.dueDate || '');
      setValue('category', reviewData.parsed.category || 'Electricity');
    }
  }, [reviewData, setValue]);

  const onSubmit = (data: ReviewReceiptFormData) => {
    if (!user || !reviewData) return;
    confirmSaveMutation.mutate({
      userId: user.id,
      reviewData,
      merchant: data.merchant,
      amount: parseFloat(data.amount),
      referenceNumber: data.referenceNumber,
      dueDate: data.dueDate,
      category: data.category,
    });
    router.push('/(tabs)/vault');
  };

  return (
    <Modal visible={reviewData !== null} animationType="slide">
      <SafeAreaView style={[scannerStyles.modalContainer, { backgroundColor: themeColors.bg }]}>
        <ScrollView contentContainerStyle={scannerStyles.modalScroll} showsVerticalScrollIndicator={false}>
          <View style={scannerStyles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[scannerStyles.modalTitle, { color: themeColors.text }]}>{labels.receipts.detailTitle}</Text>
              <Badge label={reviewData?.parsed?.parsedVia || 'TEMPLATE_REGEX'} variant="success" />
            </View>
            <TouchableOpacity onPress={clearScan} style={scannerStyles.modalClose}>
              <X size={22} color={themeColors.text} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {reviewData?.isDuplicate && (
            <View style={scannerStyles.dupBanner}>
              <AlertTriangle size={18} color={colors.brand.coral} strokeWidth={2.5} />
              <Text style={scannerStyles.dupBannerText}>{labels.scanner.warningDuplicate}</Text>
            </View>
          )}

          <View style={[scannerStyles.formCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={scannerStyles.fieldLabel}>Merchant / Provider</Text>
            <Controller
              control={control}
              name="merchant"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  style={[scannerStyles.input, { color: themeColors.text, borderColor: themeColors.border, backgroundColor: themeColors.bg }]}
                />
              )}
            />
            {errors.merchant && <Text style={scannerStyles.errorText}>{errors.merchant.message}</Text>}

            <Text style={scannerStyles.fieldLabel}>Extracted Amount (PHP)</Text>
            <Controller
              control={control}
              name="amount"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  keyboardType="decimal-pad"
                  style={[scannerStyles.input, { color: themeColors.text, borderColor: themeColors.border, backgroundColor: themeColors.bg }]}
                />
              )}
            />
            {errors.amount && <Text style={scannerStyles.errorText}>{errors.amount.message}</Text>}

            <Text style={scannerStyles.fieldLabel}>Reference / Account Number</Text>
            <Controller
              control={control}
              name="referenceNumber"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  style={[scannerStyles.input, { color: themeColors.text, borderColor: themeColors.border, backgroundColor: themeColors.bg }]}
                />
              )}
            />

            <Text style={scannerStyles.fieldLabel}>Due Date (YYYY-MM-DD)</Text>
            <Controller
              control={control}
              name="dueDate"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  style={[scannerStyles.input, { color: themeColors.text, borderColor: themeColors.border, backgroundColor: themeColors.bg }]}
                />
              )}
            />

            <Text style={scannerStyles.fieldLabel}>Raw OCR Text</Text>
            <View style={[scannerStyles.ocrBox, { backgroundColor: themeColors.bg }]}>
              <Text style={{ color: themeColors.subtext, fontSize: 12, lineHeight: 18 }}>{reviewData?.ocrText}</Text>
            </View>
          </View>

          <View style={scannerStyles.btnRow}>
            <Button title={labels.receipts.discardBtn} variant="outline" onPress={clearScan} style={{ flex: 1, marginRight: spacing.xs }} />
            <Button
              title={labels.receipts.confirmBtn}
              variant="primary"
              onPress={handleSubmit(onSubmit)}
              loading={confirmSaveMutation.isPending}
              style={{ flex: 1 }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};
