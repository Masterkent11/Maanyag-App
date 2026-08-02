import React, { useEffect } from 'react';
import { View, Text, Modal, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { X, AlertTriangle, Building2, Hash, Calendar, DollarSign } from 'lucide-react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reviewReceiptSchema, ReviewReceiptFormData } from '../validation/reviewSchema';
import { ReceiptPDFGenerator } from '../services/ReceiptPDFGenerator';
import { useScannerStore } from '../store/scanner.store';
import { useScanPipelineMutation } from '../hooks/useScanPipelineMutation';
import { useAuth } from '../../auth/hooks/useAuth';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { Button } from '../../../shared/ui/Button';
import { Badge } from '../../../shared/ui/Badge';
import { Input } from '../../../shared/ui/Input';
import { ScanPresetsControl } from './ScanPresetsControl';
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

  const onSubmit = async (data: ReviewReceiptFormData, allowDuplicate: boolean = false) => {
    if (!user || !reviewData) return;

    // Generate PDF document from confirmed review data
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
              <AlertTriangle size={18} color={colors.brand.cta} strokeWidth={2.5} />
              <Text style={scannerStyles.dupBannerText}>{labels.scanner.warningDuplicate}</Text>
            </View>
          )}

          {/* Scanner Presets embedded in Review Step */}
          <ScanPresetsControl />

          <View style={[scannerStyles.formCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Controller
              control={control}
              name="merchant"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Merchant / Provider"
                  value={value}
                  onChangeText={onChange}
                  error={errors.merchant?.message}
                  leftIcon={<Building2 color={themeColors.subtext} size={18} />}
                />
              )}
            />

            <Controller
              control={control}
              name="amount"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Extracted Amount (PHP)"
                  value={value}
                  onChangeText={onChange}
                  keyboardType="decimal-pad"
                  error={errors.amount?.message}
                  leftIcon={<DollarSign color={themeColors.subtext} size={18} />}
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
                  leftIcon={<Hash color={themeColors.subtext} size={18} />}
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
                  leftIcon={<Calendar color={themeColors.subtext} size={18} />}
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
              title={reviewData?.isDuplicate ? 'Save Duplicate Anyway' : labels.receipts.confirmBtn}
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
