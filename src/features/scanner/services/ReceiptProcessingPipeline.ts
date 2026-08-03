import { ImageOptimizer } from './ImageOptimizer';
import { RuleEngine } from '../../../infrastructure/parser/ruleEngine';
import { GeminiAIProvider } from '../../../infrastructure/ai/GeminiAIProvider';
import { CloudinaryService } from '../../../infrastructure/cloudinary/CloudinaryService';
import { ParsedReceiptData } from '../../receipts/domain/Receipt';
import { SQLiteReceiptRepository } from '../../receipts/repositories/SQLiteReceiptRepository';
import { IOCREngine } from '../../../infrastructure/ocr/IOCREngine';
import { ExpoVisionOCREngine } from '../../../infrastructure/ocr/ExpoVisionOCREngine';
import { logger } from '../../../core/logger';

export class ReceiptProcessingPipeline {
  private receiptRepo = new SQLiteReceiptRepository();
  private aiProvider = new GeminiAIProvider();

  constructor(private ocrEngine: IOCREngine = new ExpoVisionOCREngine()) {}

  async processReceiptPhoto(rawUri: string, simulatedOcrText?: string): Promise<{
    optimizedUri: string;
    webpUri: string;
    cloudinaryUrl: string;
    cloudinaryPublicId: string;
    ocrText: string;
    parsed: ParsedReceiptData;
    fingerprint: string;
    isDuplicate: boolean;
  }> {
    logger.info('Starting Receipt Processing Pipeline');

    // 1. Optimize Image & Convert to WebP
    const optimized = await ImageOptimizer.optimizeForOCR(rawUri);
    const webpUri = await ImageOptimizer.compressToWebP(rawUri);

    // 2. Upload WebP compressed image to Cloudinary (with local fallback if offline)
    let cloudinaryUrl = webpUri;
    let cloudinaryPublicId = `receipt_${Date.now()}`;
    try {
      const cloudinaryResult = await CloudinaryService.uploadImage(webpUri, 'receipts');
      cloudinaryUrl = cloudinaryResult.secure_url;
      cloudinaryPublicId = cloudinaryResult.public_id;
    } catch (err) {
      logger.warn('Cloudinary immediate upload skipped/deferred to SyncWorker', { err });
    }

    // 3. OCR Text Extraction via injected IOCREngine (or simulated text for dev/testing)
    const ocrText = simulatedOcrText ?? (await this.ocrEngine.extractText(optimized.uri));

    // 4. Rule-based Regex Matching
    let parsed = RuleEngine.processRawText(ocrText);

    if (parsed) {
      logger.info('Parsed receipt via Rule Engine Template Matcher', { merchant: parsed.merchant });
    } else {
      // 5. Fallback to Pluggable AI Provider (Gemini)
      logger.info('Template match missed, invoking Gemini AI Provider');
      parsed = await this.aiProvider.extractReceiptData(ocrText);
    }

    const resolvedParsed = parsed!;

    // 6. Generate SHA256 Fingerprint
    const fingerprint = RuleEngine.generateFingerprint(
      resolvedParsed.merchant,
      resolvedParsed.amount,
      resolvedParsed.referenceNumber,
      resolvedParsed.date
    );

    // 7. Check Duplicate Cache
    const existing = await this.receiptRepo.getByFingerprint(fingerprint);
    const isDuplicate = existing !== null;

    if (isDuplicate) {
      logger.warn('Duplicate receipt detected via SHA256 fingerprint', { fingerprint });
    }

    return {
      optimizedUri: optimized.uri,
      webpUri,
      cloudinaryUrl,
      cloudinaryPublicId,
      ocrText,
      parsed: resolvedParsed,
      fingerprint,
      isDuplicate,
    };
  }
}
