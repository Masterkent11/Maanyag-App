import { useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { logger } from '../../../core/logger';

export interface UseGalleryImportResult {
  importFromGallery: () => Promise<string | null>;
}

export function useGalleryImport(): UseGalleryImportResult {
  const importFromGallery = useCallback(async (): Promise<string | null> => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        logger.info('Media library permission denied');
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.9,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        logger.info('Gallery selection canceled');
        return null;
      }

      const selectedUri = result.assets[0].uri;
      logger.info('Selected image from gallery', { uri: selectedUri });
      return selectedUri;
    } catch (err) {
      logger.error('Failed to import image from gallery', err);
      return null;
    }
  }, []);

  return {
    importFromGallery,
  };
}
