import { Receipt } from '../domain/Receipt';
import { BillCategory } from '../../../shared/ui/CategoryIcon';

export const CATEGORY_ALIAS_MAP: Record<string, BillCategory> = {
  // Utilities
  kuryente: 'electricity',
  electric: 'electricity',
  electricity: 'electricity',
  fibeco: 'electricity',
  meralco: 'electricity',
  tubig: 'water',
  water: 'water',
  internet: 'internet',
  pldt: 'internet',
  globe: 'internet',
  wifi: 'internet',

  // Living & Lifestyle
  pagkain: 'food',
  food: 'food',
  dining: 'food',
  grocery: 'grocery',
  groceries: 'grocery',
  shopping: 'shopping',
  transportation: 'transportation',
  fare: 'transportation',
  healthcare: 'healthcare',
  medical: 'healthcare',
  education: 'education',
  tuition: 'education',
  entertainment: 'entertainment',

  // Digital Subscriptions
  netflix: 'subscription',
  spotify: 'subscription',
  claude: 'subscription',
  chatgpt: 'subscription',
  subscription: 'subscription',

  // Fallback
  general: 'general',
};

export class ReceiptMapper {
  public static toCanonicalCategory(rawCategory?: string | null): BillCategory {
    if (!rawCategory) return 'general';
    const key = rawCategory.trim().toLowerCase();
    return CATEGORY_ALIAS_MAP[key] ?? 'general';
  }

  public static toDomain(row: any): Receipt {
    const parsedJson = row.parsed_json ? JSON.parse(row.parsed_json) : null;
    const rawCat = row.category || parsedJson?.category || null;
    const canonicalCategory = ReceiptMapper.toCanonicalCategory(rawCat);

    return {
      id: row.id,
      userId: row.user_id,
      originalImagePath: row.original_image_path,
      webpImagePath: row.webp_image_path,
      cloudinaryUrl: row.cloudinary_url || null,
      cloudinaryPublicId: row.cloudinary_public_id || null,
      pdfPath: row.pdf_path || null,
      pdfCloudinaryUrl: row.pdf_cloudinary_url || null,
      rawOcrText: row.raw_ocr_text,
      parsedJson: parsedJson
        ? {
            ...parsedJson,
            category: canonicalCategory,
          }
        : null,
      merchant: row.merchant,
      amount: row.amount,
      date: row.date,
      dueDate: row.due_date,
      referenceNumber: row.reference_number,
      fingerprint: row.fingerprint,
      confidenceScore: row.confidence_score,
      syncStatus: row.sync_status,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}
