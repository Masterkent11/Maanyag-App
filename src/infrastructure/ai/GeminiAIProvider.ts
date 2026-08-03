import { GoogleGenAI } from '@google/genai';
import { env } from '../../core/config/env';
import { logger } from '../../core/logger';
import { ParsedReceiptData } from '../../features/receipts/domain/Receipt';

export class GeminiAIProvider {
  /**
   * Extracts structured receipt data from raw OCR text using Gemini.
   * Falls back to manual-review placeholder when API key is unconfigured.
   */
  async extractReceiptData(ocrText: string): Promise<ParsedReceiptData> {
    if (!env.GEMINI_API_KEY) {
      logger.warn('Gemini API key not configured, returning manual review fallback', {});
      return this.fallbackManualData();
    }

    try {
      const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
      const prompt = `
Extract data from this receipt OCR text and respond with valid JSON ONLY in this structure:
{
  "merchant": string | null,
  "amount": number | null,
  "date": "YYYY-MM-DD" | null,
  "dueDate": "YYYY-MM-DD" | null,
  "referenceNumber": string | null,
  "accountNumber": string | null,
  "category": "Electricity" | "Water" | "Internet" | "Grocery" | "Food" | "Shopping" | "Others"
}

OCR Text:
${ocrText}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [prompt],
      });

      const text = response.text || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      return {
        merchant: parsed.merchant || null,
        amount: typeof parsed.amount === 'number' ? parsed.amount : null,
        date: parsed.date || null,
        dueDate: parsed.dueDate || null,
        referenceNumber: parsed.referenceNumber || null,
        accountNumber: null,
        category: parsed.category || 'Others',
        confidence: 0.90,
        parsedVia: 'AI_GEMINI',
      };
    } catch (error) {
      logger.warn('GeminiAIProvider extraction failed, returning manual review fallback', { error });
      return this.fallbackManualData();
    }
  }

  /**
   * Generates financial insights from expense data using Gemini.
   * Returns an empty array when API key is unconfigured or the call fails.
   * The presentation layer owns all empty-state messaging.
   */
  async generateInsights(expenseData: { totalAmount: number; categories: Record<string, number> }): Promise<Array<{ title: string; description: string }>> {
    if (!env.GEMINI_API_KEY) {
      logger.warn('Gemini API key unconfigured, returning empty insights array', {});
      return [];
    }

    try {
      const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
      const prompt = `
Given this monthly spending summary:
Total Spending: ₱${expenseData.totalAmount}
Category Breakdown: ${JSON.stringify(expenseData.categories)}

Generate 2 actionable financial advice insights. Return valid JSON ONLY:
[
  { "title": string, "description": string }
]
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [prompt],
      });

      const text = response.text || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJson);
    } catch (error) {
      logger.warn('GeminiAIProvider generateInsights failed, returning empty array', { error });
      return [];
    }
  }

  private fallbackManualData(): ParsedReceiptData {
    return {
      merchant: null,
      amount: null,
      date: null,
      dueDate: null,
      referenceNumber: null,
      accountNumber: null,
      category: 'Others',
      confidence: 0.0,
      parsedVia: 'MANUAL',
    };
  }
}
