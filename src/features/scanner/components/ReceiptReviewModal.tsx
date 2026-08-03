import React, { useEffect } from 'react';
import { View, Text, Modal, SafeAreaView, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { X, AlertTriangle, Building2, Hash, Calendar, Tag } from 'lucide-react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reviewReceiptSchema, ReviewReceiptFormData } from '../validation/reviewSchema';
import { ReceiptPDFGenerator } from '../services/ReceiptPDFGenerator';
import { useScannerStore } from '../store/scanner.store';
import { useScanPipelineMutation } from '../hooks/useScanPipelineMutation';
import { useAuth } from '../../auth/hooks/useAuth';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { useSettingsStore } from '../../../shared/stores/settings.store';
import { useLabels } from '../../../shared/constants/labels';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { useRouter } from 'expo-router';

export const ReceiptReviewModal: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const user = useAuth((s) => s.user);
  const router = useRouter();
  const labels = useLabels();
  const currencySymbol = useSettingsStore((s) => s.currencySymbol);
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

  const onSubmit = async (data: ReviewReceiptFormData, allowDuplicate: boolean = false) => {
    if (!user || !reviewData) return;

    const pdfResult = await ReceiptPDFGenerator.generate({
      merchant: data.merchant,
      amount: parseFloat(data.amount),
      date: reviewData.parsed.date || new Date().toISOString().substring(0, 10),
      dueDate: data.dueDate,
      referenceNumber: data.referenceNumber,
      category: data.category,
      rawOcrText: reviewData.ocrText,
      parsedVia: reviewData.parsed.parsedVia,
      confidence: reviewData.parsed.confidence,
    });

    const updatedReviewData = {
      ...reviewData,
      pdfPath: pdfResult.pdfPath || null,
    };

    confirmSaveMutation.mutate({
      userId: user.id,
      reviewData: updatedReviewData,
      merchant: data.merchant,
      amount: parseFloat(data.amount),
      referenceNumber: data.referenceNumber,
      dueDate: data.dueDate,
      category: data.category,
      allowDuplicate: allowDuplicate || reviewData.isDuplicate,
    });
    router.push('/(tabs)/vault');
  };

  return (
    <Modal visible={reviewData !== null} animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={[styles.modalContainer, { backgroundColor: isDark ? themeColors.bg : '#FFFFFF' }]}>
        <ScrollView contentContainerStyle={styles.modalScroll} showsVerticalScrollIndicator={false}>
          {/* Top Navigation Header */}
          <View style={[styles.modalHeader, { borderBottomColor: themeColors.border }]}>
            <Text style={[styles.modalTitle, { color: themeColors.text }]}>{labels.receipts.detailTitle}</Text>
            <TouchableOpacity onPress={clearScan} style={styles.modalClose} activeOpacity={0.7}>
              <X size={20} color={themeColors.text} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {reviewData?.isDuplicate && (
            <View style={styles.dupBanner}>
              <AlertTriangle size={16} color={colors.brand.cta} strokeWidth={2.5} />
              <Text style={styles.dupBannerText}>{labels.scanner.warningDuplicate}</Text>
            </View>
          )}

          {/* Form Card for Verification */}
          <View style={[styles.formCard, { backgroundColor: isDark ? themeColors.card : '#F8F6FA', borderColor: themeColors.border }]}>
            <Controller
              control={control}
              name="merchant"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Merchant / Provider"
                  value={value}
                  onChangeText={onChange}
                  error={errors.merchant?.message}
                  leftIcon={<Building2 color={themeColors.primary} size={16} />}
                />
              )}
            />

            <Controller
              control={control}
              name="amount"
              render={({ field: { onChange, value } }) => (
                <Input
                  label={`Extracted Amount (${currencySymbol})`}
                  value={value}
                  onChangeText={onChange}
                  keyboardType="decimal-pad"
                  error={errors.amount?.message}
                  leftIcon={<Tag color={themeColors.primary} size={16} />}
                />
              )}
            />

            <Controller
              control={control}
              name="referenceNumber"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Reference / Account Number"
                  value={value}
                  onChangeText={onChange}
                  leftIcon={<Hash color={themeColors.primary} size={16} />}
                />
              )}
            />

            <Controller
              control={control}
              name="dueDate"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Due Date (YYYY-MM-DD)"
                  value={value}
                  onChangeText={onChange}
                  leftIcon={<Calendar color={themeColors.primary} size={16} />}
                />
              )}
            />

            {reviewData?.ocrText ? (
              <View style={styles.ocrSection}>
                <Text style={[styles.ocrLabel, { color: themeColors.subtext }]}>RAW OCR TEXT</Text>
                <View style={[styles.ocrBox, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#FFFFFF', borderColor: themeColors.border }]}>
                  <Text style={{ color: themeColors.subtext, fontSize: 11, lineHeight: 16 }}>{reviewData.ocrText}</Text>
                </View>
              </View>
            ) : null}
          </View>

          {/* Equal Width Standardized Action Buttons */}
          <View style={styles.btnRow}>
            <Button title={labels.receipts.discardBtn} variant="outline" onPress={clearScan} style={{ flex: 1 }} />
            <Button
              title={reviewData?.isDuplicate ? 'Save Duplicate' : labels.receipts.confirmBtn}
              variant={reviewData?.isDuplicate ? 'secondary' : 'primary'}
              onPress={handleSubmit((data) => onSubmit(data, true))}
              loading={confirmSaveMutation.isPending}
              style={{ flex: 1 }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: { flex: 1 },
  modalScroll: { padding: spacing.md, gap: spacing.xs },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: spacing.xs,
    borderBottomWidth: 1,
  },
  modalTitle: { fontSize: 18, fontWeight: '800' },
  modalClose: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  dupBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 138, 101, 0.12)',
    padding: 10,
    borderRadius: radius.md,
  },
  dupBannerText: { color: colors.brand.cta, fontSize: 11, fontWeight: '700', flex: 1 },
  formCard: {
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  ocrSection: { gap: 4, marginTop: 4 },
  ocrLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 0.6 },
  ocrBox: { padding: 10, borderRadius: radius.md, borderWidth: 1, maxHeight: 100 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: spacing.sm },
});
