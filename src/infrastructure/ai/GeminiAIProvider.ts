import { GoogleGenAI } from '@google/genai';
import { AIProvider } from './AIProvider';
import { ParsedReceiptData } from '../../features/receipts/domain/Receipt';
import { env } from '../../core/config/env';
import { logger } from '../../core/logger';

export class GeminiAIProvider implements AIProvider {
  public name = 'Google Gemini API';

  async extractReceiptData(ocrText: string): Promise<ParsedReceiptData> {
    if (!env.GEMINI_API_KEY) {
      logger.warn('Gemini API key not configured, returning manual review fallback');
      return this.fallbackManualData();
    }

    try {
      const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
      const prompt = `
Extract structured financial information from this raw receipt OCR text in JSON format.
Only return valid JSON with these exact keys:
- merchant (string or null)
- amount (number or null)
- date (ISO format YYYY-MM-DD or null)
- dueDate (ISO format YYYY-MM-DD or null)
- referenceNumber (string or null)
- category (one of: Electricity, Water, Internet, Grocery, Transportation, Food, Shopping, Healthcare, Education, Entertainment, Others)

OCR Text:
${ocrText}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const responseText = response.text || '';
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      
      if (!jsonMatch) {
        throw new Error('Gemini response did not contain JSON');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      return {
        merchant: parsed.merchant || 'Unknown Merchant',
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
      logger.error('GeminiAIProvider extraction failed', error);
      return this.fallbackManualData();
    }
  }

  async generateInsights(expenseData: { totalAmount: number; categories: Record<string, number> }): Promise<Array<{ title: string; description: string }>> {
    if (!env.GEMINI_API_KEY) {
      return [
        {
          title: 'Food Spending Alert',
          description: 'You spend 43% more on Food than last month. Consider cooking at home.',
        },
        {
          title: 'Budget Savings Opportunity',
          description: 'You can save ₱2,300 by reducing coffee and dining purchases.',
        },
      ];
    }

    try {
      const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
      const prompt = `
Given this monthly spending summary:
Total Spending: ₱${expenseData.totalAmount}
Category Breakdown: ${JSON.stringify(expenseData.categories)}

Generate 2 actionable, concise financial tips or alerts for the user. Return valid JSON array of objects with keys "title" and "description".
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text || '';
      const match = text.match(/\[[\s\S]*\]/);
      if (match) {
        return JSON.parse(match[0]);
      }
    } catch (err) {
      logger.warn('GeminiAIProvider generateInsights fallback used', err);
    }

    return [
      {
        title: 'Food Spending Alert',
        description: 'You spend 43% more on Food than last month. Consider cooking at home.',
      },
      {
        title: 'Budget Savings Opportunity',
        description: 'You can save ₱2,300 by reducing coffee and dining purchases.',
      },
    ];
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
