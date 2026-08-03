import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { FileValidator } from '../../../shared/services/FileValidator';
import { logger } from '../../../core/logger';

export interface SelectedAttachment {
  uri: string;
  mimeType: string;
  fileName: string;
  fileSize: number;
}

export function useInvoicePicker() {
  const [attachment, setAttachment] = useState<SelectedAttachment | null>(null);
  const [pickerError, setPickerError] = useState<string | null>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const clearAttachment = useCallback(() => {
    setAttachment(null);
    setPickerError(null);
  }, []);

  const handleFilePicked = useCallback(
    (file: { uri: string; mimeType: string; fileName: string; fileSize: number }) => {
      setPickerError(null);
      const validation = FileValidator.validate(file);

      if (!validation.isValid) {
        logger.warn('FileValidator rejected selected invoice file', { error: validation.error });
        setPickerError(validation.error || 'Invalid file selected');
        return false;
      }

      setAttachment(file);
      setIsPickerOpen(false);
      logger.info('Invoice file attached successfully', { fileName: file.fileName, mimeType: file.mimeType });
      return true;
    },
    []
  );

  const pickFromCamera = useCallback(async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setPickerError('Camera access permission is required');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
        allowsEditing: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const fileName = asset.fileName || `camera_invoice_${Date.now()}.jpg`;
        const fileSize = asset.fileSize || 500000; // Fallback 500KB estimate
        const mimeType = asset.mimeType || 'image/jpeg';

        handleFilePicked({
          uri: asset.uri,
          mimeType,
          fileName,
          fileSize,
        });
      }
    } catch (err: any) {
      logger.error('Failed picking image from camera', err);
      setPickerError('Failed to capture photo from camera');
    }
  }, [handleFilePicked]);

  const pickFromGallery = useCallback(async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setPickerError('Photo library access permission is required');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.85,
        allowsEditing: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const fileName = asset.fileName || `gallery_invoice_${Date.now()}.jpg`;
        const fileSize = asset.fileSize || 500000;
        const mimeType = asset.mimeType || 'image/jpeg';

        handleFilePicked({
          uri: asset.uri,
          mimeType,
          fileName,
          fileSize,
        });
      }
    } catch (err: any) {
      logger.error('Failed picking image from gallery', err);
      setPickerError('Failed to select image from photo library');
    }
  }, [handleFilePicked]);

  const pickFromDocuments = useCallback(async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const doc = result.assets[0];
        const fileName = doc.name || `doc_invoice_${Date.now()}`;
        const fileSize = doc.size || 100000;
        const mimeType = doc.mimeType || (fileName.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');

        handleFilePicked({
          uri: doc.uri,
          mimeType,
          fileName,
          fileSize,
        });
      }
    } catch (err: any) {
      logger.error('Failed picking document', err);
      setPickerError('Failed to select document file');
    }
  }, [handleFilePicked]);

  return {
    attachment,
    pickerError,
    isPickerOpen,
    setIsPickerOpen,
    clearAttachment,
    pickFromCamera,
    pickFromGallery,
    pickFromDocuments,
  };
}
