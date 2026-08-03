import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FileText, X } from 'lucide-react-native';
import { SelectedAttachment } from '../hooks/useInvoicePicker';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { typography } from '../../../shared/theme/typography';
import { spacing } from '../../../shared/theme/spacing';

interface ExpenseInvoicePreviewProps {
  attachment: SelectedAttachment;
  onRemove: () => void;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const ExpenseInvoicePreview: React.FC<ExpenseInvoicePreviewProps> = ({ attachment, onRemove }) => {
  const { themeColors } = useAppTheme();
  const isImage = attachment.mimeType.startsWith('image/') || /\.(jpg|jpeg|png|webp|heic)$/i.test(attachment.fileName);

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
      <View style={styles.leftSec}>
        {isImage ? (
          <Image source={{ uri: attachment.uri }} style={styles.thumbnail} resizeMode="cover" />
        ) : (
          <View style={[styles.pdfBadge, { backgroundColor: themeColors.bg }]}>
            <FileText size={24} color={colors.brand.coral} />
          </View>
        )}

        <View style={styles.infoCol}>
          <Text style={[styles.fileName, { color: themeColors.text }]} numberOfLines={1} ellipsizeMode="middle">
            {attachment.fileName}
          </Text>
          <Text style={[styles.fileSize, { color: themeColors.subtext }]}>{formatFileSize(attachment.fileSize)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.removeBtn} onPress={onRemove} activeOpacity={0.7} accessibilityLabel="Remove attachment">
        <X size={18} color={themeColors.subtext} strokeWidth={2} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  leftSec: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  thumbnail: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  pdfBadge: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCol: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  fileName: {
    ...typography.body,
    fontWeight: '600',
  },
  fileSize: {
    ...typography.caption,
    fontSize: 12,
    marginTop: 2,
  },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
  },
});

