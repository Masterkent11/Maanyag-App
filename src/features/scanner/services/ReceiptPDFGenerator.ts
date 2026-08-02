import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system';
import { logger } from '../../../core/logger';

export interface PDFGenerationInput {
  merchant: string;
  amount: number;
  date: string;
  dueDate?: string | null;
  referenceNumber?: string | null;
  category: string;
  rawOcrText: string;
  parsedVia: 'TEMPLATE_REGEX' | 'AI_GEMINI' | 'MANUAL';
  confidence: number;
}

export interface PDFGenerationResult {
  pdfPath: string;
  fileSizeBytes: number;
  fileName: string;
}

export class ReceiptPDFGenerator {
  static buildFileName(merchant: string, date: string, ref?: string | null): string {
    const sanitizedMerchant = (merchant || 'UNKNOWN')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '_')
      .replace(/_+/g, '_')
      .substring(0, 20);

    const formattedDate = date && date.length >= 10 ? date.substring(0, 10) : new Date().toISOString().substring(0, 10);

    const refSlug = ref && ref.trim() ? ref.trim().replace(/[^A-Za-z0-9]/g, '').substring(0, 8) : 'NREF';

    return `${sanitizedMerchant}_${formattedDate}_${refSlug}.pdf`;
  }

  static buildHTMLTemplate(input: PDFGenerationInput): string {
    const formattedAmount = Number(input.amount || 0).toLocaleString('en-PH', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    const generatedAt = new Date().toLocaleString('en-PH');

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 32px; color: #1E1026; background: #FFFFFF; }
    .receipt-container { max-width: 600px; margin: 0 auto; border: 1px solid #E2D9E5; border-radius: 16px; padding: 32px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .receipt-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #F0E8F2; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-size: 24px; font-weight: 800; color: #EF8767; }
    .parsed-badge { font-size: 12px; font-weight: 600; background: #FAF0F4; color: #795280; padding: 6px 12px; border-radius: 12px; }
    .merchant-block { text-align: center; margin-bottom: 24px; }
    .merchant-name { font-size: 28px; font-weight: 800; margin: 0 0 8px 0; color: #1E1026; }
    .category-chip { display: inline-block; font-size: 13px; font-weight: 600; background: #F0E8F2; color: #795280; padding: 4px 14px; border-radius: 14px; }
    .amount-block { background: #FAF0F4; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 28px; }
    .amount-label { font-size: 13px; color: #795280; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px; }
    .amount-value { font-size: 36px; font-weight: 800; color: #EF8767; margin-top: 4px; }
    .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 28px; background: #FDFBFC; border: 1px solid #F0E8F2; border-radius: 12px; padding: 20px; }
    .detail-row { display: flex; flex-direction: column; }
    .detail-label { font-size: 11px; text-transform: uppercase; color: #795280; font-weight: 600; margin-bottom: 4px; }
    .detail-value { font-size: 15px; font-weight: 700; color: #1E1026; }
    .ocr-block { border-top: 1px dashed #E2D9E5; padding-top: 20px; margin-bottom: 28px; }
    .ocr-label { font-size: 12px; font-weight: 700; color: #795280; text-transform: uppercase; margin-bottom: 8px; }
    .ocr-text { font-family: monospace; font-size: 11px; background: #F8F5F9; padding: 14px; border-radius: 8px; white-space: pre-wrap; word-break: break-word; color: #4A3B52; }
    .receipt-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #F0E8F2; padding-top: 16px; font-size: 12px; color: #795280; }
    .watermark { font-weight: 700; color: #EF8767; }
  </style>
</head>
<body>
  <div class="receipt-container">
    <div class="receipt-header">
      <div class="brand">🧾 Maanyag</div>
      <div class="parsed-badge">${input.parsedVia} • ${input.confidence}% confidence</div>
    </div>

    <div class="merchant-block">
      <h1 class="merchant-name">${input.merchant || 'Unknown Merchant'}</h1>
      <div class="category-chip">${input.category || 'Utilities'}</div>
    </div>

    <div class="amount-block">
      <div class="amount-label">Total Amount Due</div>
      <div class="amount-value">₱${formattedAmount}</div>
    </div>

    <div class="details-grid">
      <div class="detail-row">
        <span class="detail-label">Date</span>
        <span class="detail-value">${input.date || 'N/A'}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Due Date</span>
        <span class="detail-value">${input.dueDate || 'N/A'}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Reference No.</span>
        <span class="detail-value">${input.referenceNumber || 'N/A'}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Category</span>
        <span class="detail-value">${input.category || 'Utilities'}</span>
      </div>
    </div>

    <div class="ocr-block">
      <div class="ocr-label">Raw OCR Capture</div>
      <pre class="ocr-text">${input.rawOcrText || 'No raw OCR text available.'}</pre>
    </div>

    <div class="receipt-footer">
      <div class="watermark">Digitized by Maanyag</div>
      <div class="timestamp">Generated: ${generatedAt}</div>
    </div>
  </div>
</body>
</html>`;
  }

  static async generate(input: PDFGenerationInput): Promise<PDFGenerationResult> {
    try {
      logger.info('Generating PDF receipt document', { merchant: input.merchant, amount: input.amount });

      const fileName = ReceiptPDFGenerator.buildFileName(input.merchant, input.date, input.referenceNumber);
      const html = ReceiptPDFGenerator.buildHTMLTemplate(input);

      const printResult = await Print.printToFileAsync({
        html,
        base64: false,
      });

      const docDir = (FileSystem as any).documentDirectory || '';
      const targetDir = `${docDir}pdfs/`;
      const dirInfo = await FileSystem.getInfoAsync(targetDir);
      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(targetDir, { intermediates: true });
      }

      const targetPath = `${targetDir}${fileName}`;
      await FileSystem.moveAsync({
        from: printResult.uri,
        to: targetPath,
      });

      const fileInfo = await FileSystem.getInfoAsync(targetPath);
      const fileSizeBytes = fileInfo.exists && 'size' in fileInfo ? fileInfo.size : 0;

      logger.info('Successfully generated and saved receipt PDF', { targetPath, fileName, fileSizeBytes });

      return {
        pdfPath: targetPath,
        fileName,
        fileSizeBytes,
      };
    } catch (err) {
      logger.error('Failed to generate receipt PDF, returning fallback graceful result', err);
      return {
        pdfPath: '',
        fileName: '',
        fileSizeBytes: 0,
      };
    }
  }
}
