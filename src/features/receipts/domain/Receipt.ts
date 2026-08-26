export interface ParsedReceiptData {
  merchant: string | null;
  amount: number | null;
  date: string | null;
  dueDate: string | null;
  referenceNumber: string | null;
  accountNumber: string | null;
  category: string | null;
  confidence: number;
  parsedVia: 'TEMPLATE_REGEX' | 'AI_GEMINI' | 'MANUAL';
}

export interface Receipt {
  id: string;
  userId: string;
  originalImagePath: string;
  webpImagePath: string;
  cloudinaryUrl?: string | null;
  cloudinaryPublicId?: string | null;
  pdfPath?: string | null;
  pdfCloudinaryUrl?: string | null;
  rawOcrText: string | null;
  parsedJson: ParsedReceiptData | null;
  merchant: string | null;
  amount: number | null;
  date: string | null;
  dueDate: string | null;
  referenceNumber: string | null;
  fingerprint: string | null;
  confidenceScore: number;
  syncStatus: 'PENDING' | 'QUEUED' | 'SYNCED' | 'FAILED';
  createdAt: string;
  updatedAt: string;
}
