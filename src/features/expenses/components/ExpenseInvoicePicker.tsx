import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { PlusCircle, Camera, Image as ImageIcon, FileText, X } from 'lucide-react-native';
import { SelectedAttachment } from '../hooks/useInvoicePicker';
import { ExpenseInvoicePreview } from './ExpenseInvoicePreview';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';

interface ExpenseInvoicePickerProps {
  attachment: SelectedAttachment | null;
  pickerError?: string | null;
  isModalVisible: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onPickCamera: () => void;
  onPickGallery: () => void;
  onPickDocuments: () => void;
  onRemoveAttachment: () => void;
}

export const ExpenseInvoicePicker: React.FC<ExpenseInvoicePickerProps> = ({
  attachment,
  pickerError,
  isModalVisible,
  onOpenModal,
  onCloseModal,
  onPickCamera,
  onPickGallery,
  onPickDocuments,
  onRemoveAttachment,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionLabel, { color: themeColors.subtext }]}>INVOICE</Text>

      {attachment ? (
        <ExpenseInvoicePreview attachment={attachment} onRemove={onRemoveAttachment} />
      ) : (
        <TouchableOpacity
          style={[styles.dashedBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
          onPress={onOpenModal}
          activeOpacity={0.75}
        >
          <PlusCircle size={20} color={themeColors.subtext} style={styles.plusIcon} />
          <Text style={[styles.addInvoiceText, { color: themeColors.subtext }]}>Add Invoice</Text>
        </TouchableOpacity>
      )}

      {pickerError ? <Text style={styles.errorText}>{pickerError}</Text> : null}

      {/* Action Sheet Modal */}
      <Modal visible={isModalVisible} animationType="fade" transparent onRequestClose={onCloseModal}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onCloseModal}>
          <View style={[styles.actionSheet, { backgroundColor: themeColors.card }]}>
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: themeColors.text }]}>Add Invoice Attachment</Text>
              <TouchableOpacity onPress={onCloseModal} style={styles.closeBtn}>
                <X size={20} color={themeColors.subtext} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={[styles.sheetOption, { borderBottomColor: themeColors.border }]} onPress={onPickCamera} activeOpacity={0.7}>
              <Camera size={22} color={themeColors.primary} />
              <Text style={[styles.optionText, { color: themeColors.text }]}>Take Photo with Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.sheetOption, { borderBottomColor: themeColors.border }]} onPress={onPickGallery} activeOpacity={0.7}>
              <ImageIcon size={22} color={themeColors.primary} />
              <Text style={[styles.optionText, { color: themeColors.text }]}>Choose from Photo Library</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.sheetOption, { borderBottomColor: themeColors.border }]} onPress={onPickDocuments} activeOpacity={0.7}>
              <FileText size={22} color={themeColors.primary} />
              <Text style={[styles.optionText, { color: themeColors.text }]}>Browse Document Files (PDF)</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  dashedBox: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusIcon: {
    marginRight: 8,
  },
  addInvoiceText: {
    fontSize: 15,
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: '#E74C3C',
    marginTop: 4,
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  actionSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  sheetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: spacing.md,
  },
});
