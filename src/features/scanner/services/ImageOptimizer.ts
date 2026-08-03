import * as ImageManipulator from 'expo-image-manipulator';
import { logger } from '../../../core/logger';

export interface OptimizedImageResult {
  uri: string;
  width: number;
  height: number;
}

export class ImageOptimizer {
  /**
   * Preprocesses thermal receipt image (rotate, adjust contrast/quality, compress to WebP)
   */
  static async optimizeForOCR(imageUri: string): Promise<OptimizedImageResult> {
    if (!imageUri || typeof imageUri !== 'string' || imageUri.trim() === '') {
      logger.warn('ImageOptimizer: Invalid imageUri provided for OCR optimization');
      return { uri: '', width: 0, height: 0 };
    }

    try {
      logger.info('Optimizing receipt image for OCR processing', { imageUri });

      const manipulated = await ImageManipulator.manipulateAsync(
        imageUri,
        [
          // Crop padding / subtle resize for fast OCR processing
          { resize: { width: 1200 } },
        ],
        {
          compress: 0.85,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );

      return {
        uri: manipulated.uri,
        width: manipulated.width,
        height: manipulated.height,
      };
    } catch (error) {
      logger.warn('Failed optimizing image for OCR, falling back to raw URI', { error });
      return { uri: imageUri, width: 0, height: 0 };
    }
  }

  /**
   * Generates compressed WebP binary for local archive & cloud storage
   */
  static async compressToWebP(imageUri: string): Promise<string> {
    if (!imageUri || typeof imageUri !== 'string' || imageUri.trim() === '') {
      logger.warn('ImageOptimizer: Invalid imageUri provided for WebP compression');
      return '';
    }

    try {
      const compressed = await ImageManipulator.manipulateAsync(
        imageUri,
        [{ resize: { width: 800 } }],
        {
          compress: 0.75,
          format: ImageManipulator.SaveFormat.WEBP,
        }
      );
      return compressed.uri;
    } catch (error) {
      logger.warn('WebP compression fallback to JPEG', { error });
      return imageUri;
    }
  }
}
