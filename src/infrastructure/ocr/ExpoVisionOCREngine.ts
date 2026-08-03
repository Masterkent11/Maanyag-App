import { Platform } from 'react-native';
import TextRecognition from '@react-native-ml-kit/text-recognition';
import { IOCREngine } from './IOCREngine';
import { logger } from '../../core/logger';

export class ExpoVisionOCREngine implements IOCREngine {
  readonly name = 'ExpoVisionMLKit';

  async extractText(imageUri: string): Promise<string> {
    if (!imageUri || typeof imageUri !== 'string' || imageUri.trim() === '') {
      logger.warn('ExpoVisionOCREngine: Invalid or empty imageUri provided', { imageUri });
      return '';
    }

    try {
      logger.info('Extracting text via ML Kit OCR engine', { imageUri });
      
      // Native MLKit JSI module invocation safely wrapped
      const result = await TextRecognition.recognize(imageUri);
      const text = result?.text || '';
      logger.info('ML Kit OCR extraction completed', { textLength: text.length });
      return text;
    } catch (err) {
      logger.warn('ExpoVisionOCREngine text extraction unavailable or failed (simulator/web JSI bridge), deferring to AI fallback', { err });
      return '';
    }
  }
}

