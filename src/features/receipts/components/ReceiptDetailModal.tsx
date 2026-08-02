import React from 'react';
import { View, Text, Modal, SafeAreaView, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { X, Hash, Calendar, Fingerprint, FileText, Trash2, Cloud, RefreshCw } from 'lucide-react-native';
import { useReceiptStore } from '../store/receipt.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { CloudinaryService } from '../../../infrastructure/cloudinary/CloudinaryService';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { Badge } from '../../../shared/ui/Badge';
import { colors } from '../../../shared/theme/colors';
import { receiptStyles } from '../styles/receipt.styles';

export const ReceiptDetailModal: React.FC = () => {
  const { themeColors } = useAppTheme();
  const selectedReceipt = useReceiptStore((s) => s.selectedReceipt);
  const setSelectedReceipt = useReceiptStore((s) => s.setSelectedReceipt);
  const deleteReceipt = useReceiptStore((s) => s.deleteReceipt);
  const user = useAuth((s) => s.user);

  if (!selectedReceipt) return null;

  const displayImageUri = selectedReceipt.cloudinaryUrl || selectedReceipt.originalImagePath;

  const handleDelete = () => {
    Alert.alert('Delete Receipt', 'Are you sure you want to delete this receipt? This action will also delete the remote Cloudinary asset.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          if (selectedReceipt.cloudinaryPublicId) {
            await CloudinaryService.deleteImage(selectedReceipt.cloudinaryPublicId);
          }
          if (user) {
            await deleteReceipt(selectedReceipt.id, user.id);
          }
          setSelectedReceipt(null);
        },
      },
    ]);
  };

  return (
    <Modal visible={selectedReceipt !== null} animationType="slide">
      <SafeAreaView style={[receiptStyles.modalContainer, { backgroundColor: themeColors.background }]}>
        <ScrollView contentContainerStyle={receiptStyles.modalScroll} showsVerticalScrollIndicator={false}>
          <View style={receiptStyles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[receiptStyles.modalTitle, { color: themeColors.text }]}>{selectedReceipt.merchant}</Text>
              <Text style={[receiptStyles.modalSub, { color: themeColors.subtext }]}>Receipt details & Cloudinary storage</Text>
            </View>
            <TouchableOpacity onPress={() => setSelectedReceipt(null)} style={receiptStyles.modalClose}>
              <X size={22} color={themeColors.text} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Cloudinary Receipt Image Preview */}
          {displayImageUri && (
            <View style={{ marginHorizontal: 16, marginBottom: 16, borderRadius: 16, overflow: 'hidden', height: 220, backgroundColor: '#000' }}>
              <Image source={{ uri: displayImageUri }} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
              {selectedReceipt.cloudinaryUrl && (
                <View style={{ position: 'absolute', top: 10, right: 10, backgroundColor: colors.brand.plum, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Cloud size={12} color="#FFFFFF" />
                  <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '700' }}>Cloudinary CDN</Text>
                </View>
              )}
            </View>
          )}

          <View style={[receiptStyles.detailCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={receiptStyles.detailLabel}>Receipt Amount</Text>
            <CurrencyText amount={selectedReceipt.amount || 0} style={receiptStyles.detailAmount} />

            <View style={receiptStyles.detailRow}>
              <Hash size={16} color={colors.brand.mauve} strokeWidth={2} />
              <View style={receiptStyles.detailRowText}>
                <Text style={receiptStyles.detailLabel}>Reference Number</Text>
                <Text style={[receiptStyles.detailValue, { color: themeColors.text }]}>
                  {selectedReceipt.referenceNumber || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={receiptStyles.detailRow}>
              <Calendar size={16} color={colors.brand.mauve} strokeWidth={2} />
              <View style={receiptStyles.detailRowText}>
                <Text style={receiptStyles.detailLabel}>Bill Due Date</Text>
                <Text style={[receiptStyles.detailValue, { color: themeColors.text }]}>
                  {selectedReceipt.dueDate || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={receiptStyles.detailRow}>
              <Fingerprint size={16} color={colors.brand.mauve} strokeWidth={2} />
              <View style={receiptStyles.detailRowText}>
                <Text style={receiptStyles.detailLabel}>SHA256 Fingerprint</Text>
                <Text style={[receiptStyles.detailMono, { color: themeColors.subtext }]} numberOfLines={2}>
                  {selectedReceipt.fingerprint}
                </Text>
              </View>
            </View>

            <View style={receiptStyles.detailRow}>
              <FileText size={16} color={colors.brand.mauve} strokeWidth={2} />
              <View style={receiptStyles.detailRowText}>
                <Text style={receiptStyles.detailLabel}>Raw OCR Text</Text>
                <View style={[receiptStyles.ocrBox, { backgroundColor: themeColors.background }]}>
                  <Text style={{ color: themeColors.subtext, fontSize: 12, lineHeight: 18 }}>
                    {selectedReceipt.rawOcrText}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleDelete}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.status.danger + '15', padding: 14, borderRadius: 12, marginTop: 16 }}
            >
              <Trash2 size={18} color={colors.status.danger} />
              <Text style={{ color: colors.status.danger, fontWeight: '700', fontSize: 14 }}>Delete Receipt & Cloudinary Asset</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};
