import { ReceiptTemplateRegistry } from './ReceiptTemplateRegistry';
import { ParsedReceiptData } from '../../features/receipts/domain/Receipt';

export class RuleEngine {
  /**
   * Generates a deterministic SHA256-like fingerprint string from extracted metadata
   */
  static generateFingerprint(merchant: string | null, amount: number | null, refNum: string | null, date: string | null): string {
    const raw = `${(merchant || 'unknown').toLowerCase().trim()}_${amount || 0}_${(refNum || '').trim()}_${(date || '').trim()}`;
    
    // Simple fast hash algorithm for local fingerprinting
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      const char = raw.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0; // Convert to 32bit integer
    }
    return 'fp_' + Math.abs(hash).toString(36) + '_' + raw.length;
  }

  /**
   * Processes raw OCR text through template matching
   */
  static processRawText(rawText: string): ParsedReceiptData | null {
    if (!rawText || rawText.trim().length === 0) return null;
    return ReceiptTemplateRegistry.matchAndParse(rawText);
  }
}
