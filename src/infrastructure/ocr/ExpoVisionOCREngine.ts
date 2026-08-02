import TextRecognition from '@react-native-ml-kit/text-recognition';
import { IOCREngine } from './IOCREngine';
import { logger } from '../../core/logger';

export class ExpoVisionOCREngine implements IOCREngine {
  readonly name = 'ExpoVisionMLKit';

  async extractText(imageUri: string): Promise<string> {
    try {
      logger.info('Extracting text via ML Kit OCR engine', { imageUri });
      const result = await TextRecognition.recognize(imageUri);
      const text = result?.text || '';
      logger.info('ML Kit OCR extraction completed', { textLength: text.length });
      return text;
    } catch (err) {
      logger.error('ExpoVisionOCREngine text extraction failed, returning empty string for AI fallback', err);
      return '';
    }
  }
}
