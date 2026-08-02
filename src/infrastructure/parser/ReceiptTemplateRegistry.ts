import { ParsedReceiptData } from '../../features/receipts/domain/Receipt';

export interface BillerTemplate {
  id: string;
  name: string;
  category: string;
  keywords: string[];
  parse: (rawText: string) => Partial<ParsedReceiptData> | null;
}

export class ReceiptTemplateRegistry {
  private static templates: BillerTemplate[] = [];

  static registerTemplate(template: BillerTemplate): void {
    this.templates.push(template);
  }

  static getTemplates(): BillerTemplate[] {
    return this.templates;
  }

  static matchAndParse(rawText: string): ParsedReceiptData | null {
    const textUpper = rawText.toUpperCase();

    for (const tmpl of this.templates) {
      const isMatch = tmpl.keywords.some((kw) => textUpper.includes(kw.toUpperCase()));
      if (isMatch) {
        const extracted = tmpl.parse(rawText);
        if (extracted) {
          return {
            merchant: extracted.merchant || tmpl.name,
            amount: extracted.amount !== undefined ? extracted.amount : null,
            date: extracted.date || null,
            dueDate: extracted.dueDate || null,
            referenceNumber: extracted.referenceNumber || null,
            accountNumber: extracted.accountNumber || null,
            category: extracted.category || tmpl.category,
            confidence: 0.95,
            parsedVia: 'TEMPLATE_REGEX',
          };
        }
      }
    }

    return null;
  }
}

// Built-in Philippine Utility Templates

// Helper regex for amount matching with P / PHP / ₱ / plain decimal
const extractAmount = (text: string): number | null => {
  const match = text.match(/(?:TOTAL AMOUNT DUE|AMOUNT DUE|TOTAL DUE|PAYABLE|AMOUNT|NET AMOUNT|PHP|₱|P)\s*:?\s*(?:PHP|₱|P)?\s*([\d,]+\.\d{2})/i);
  if (match && match[1]) {
    return parseFloat(match[1].replace(/,/g, ''));
  }
  return null;
};

// 1. FIBECO (First Bukidnon Electric Cooperative)
ReceiptTemplateRegistry.registerTemplate({
  id: 'fibeco',
  name: 'FIBECO',
  category: 'Electricity',
  keywords: ['FIBECO', 'FIRST BUKIDNON ELECTRIC', 'KWH', 'METER READ'],
  parse: (text: string) => {
    const amount = extractAmount(text);
    const refMatch = text.match(/(?:REF NO|ACCOUNT NO|BILL NO|OR NO)\s*:?\s*([A-Z0-9-]+)/i);
    const dateMatch = text.match(/(?:DATE|BILL DATE)\s*:?\s*(\d{2}[\/\.-]\d{2}[\/\.-]\d{4}|\d{4}[\/\.-]\d{2}[\/\.-]\d{2})/i);
    const dueMatch = text.match(/(?:DUE DATE)\s*:?\s*(\d{2}[\/\.-]\d{2}[\/\.-]\d{4}|\d{4}[\/\.-]\d{2}[\/\.-]\d{2})/i);

    return {
      merchant: 'FIBECO',
      amount,
      referenceNumber: refMatch ? refMatch[1] : null,
      date: dateMatch ? dateMatch[1] : null,
      dueDate: dueMatch ? dueMatch[1] : null,
      category: 'Electricity',
    };
  },
});

// 2. Local Water District
ReceiptTemplateRegistry.registerTemplate({
  id: 'water_district',
  name: 'Water District',
  category: 'Water',
  keywords: ['WATER DISTRICT', 'METRO WATER', 'CUBIC METER', 'CU.M'],
  parse: (text: string) => {
    const amount = extractAmount(text);
    const refMatch = text.match(/(?:ACCOUNT|REF|BILL)\s*(?:NO|\.)?\s*:?\s*([A-Z0-9-]+)/i);
    const dueMatch = text.match(/(?:DUE DATE)\s*:?\s*(\d{2}[\/\.-]\d{2}[\/\.-]\d{4}|\d{4}[\/\.-]\d{2}[\/\.-]\d{2})/i);

    return {
      merchant: 'Water District',
      amount,
      referenceNumber: refMatch ? refMatch[1] : null,
      dueDate: dueMatch ? dueMatch[1] : null,
      category: 'Water',
    };
  },
});

// 3. PLDT Home / Fiber
ReceiptTemplateRegistry.registerTemplate({
  id: 'pldt',
  name: 'PLDT Home',
  category: 'Internet',
  keywords: ['PLDT', 'PHILIPPINE LONG DISTANCE', 'ACCOUNT NUMBER'],
  parse: (text: string) => {
    const amount = extractAmount(text);
    const refMatch = text.match(/(?:ACCOUNT NUMBER|ACCOUNT NO)\s*:?\s*(\d+)/i);
    const dueMatch = text.match(/(?:DUE DATE)\s*:?\s*([A-Za-z]+\s+\d{1,2},\s+\d{4}|\d{2}[\/\.-]\d{2}[\/\.-]\d{4})/i);

    return {
      merchant: 'PLDT',
      amount,
      accountNumber: refMatch ? refMatch[1] : null,
      dueDate: dueMatch ? dueMatch[1] : null,
      category: 'Internet',
    };
  },
});

// 4. Globe Telecom / Broadband
ReceiptTemplateRegistry.registerTemplate({
  id: 'globe',
  name: 'Globe Telecom',
  category: 'Internet',
  keywords: ['GLOBE', 'GLOBE TELECOM', 'GLOBE AT HOME'],
  parse: (text: string) => {
    const amount = extractAmount(text);
    const refMatch = text.match(/(?:ACCOUNT NO|ACCOUNT)\s*:?\s*(\d+)/i);

    return {
      merchant: 'Globe Telecom',
      amount,
      accountNumber: refMatch ? refMatch[1] : null,
      category: 'Internet',
    };
  },
});

// 5. GCash Digital Receipt
ReceiptTemplateRegistry.registerTemplate({
  id: 'gcash',
  name: 'GCash',
  category: 'Others',
  keywords: ['GCASH', 'EXPRESS SEND', 'PAY BILLS', 'REF NO.'],
  parse: (text: string) => {
    const amount = extractAmount(text);
    const refMatch = text.match(/(?:REF NO\.|REF NO|REFERENCE NO)\s*:?\s*(\d{4}\s*\d{3}\s*\d{6}|\d+)/i);

    return {
      merchant: 'GCash',
      amount,
      referenceNumber: refMatch ? refMatch[1].replace(/\s+/g, '') : null,
      category: 'Others',
    };
  },
});

// 6. Maya (PayMaya)
ReceiptTemplateRegistry.registerTemplate({
  id: 'maya',
  name: 'Maya',
  category: 'Others',
  keywords: ['MAYA', 'PAYMAYA', 'TRANSACTION ID', 'REFERENCE NUMBER'],
  parse: (text: string) => {
    const amount = extractAmount(text);
    const refMatch = text.match(/(?:REF NO|REFERENCE NUMBER|REFERENCE NO)\s*:?\s*([A-Z0-9]+)/i);

    return {
      merchant: 'Maya',
      amount,
      referenceNumber: refMatch ? refMatch[1] : null,
      category: 'Others',
    };
  },
});
