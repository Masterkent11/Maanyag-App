import { create } from 'zustand';

export interface ScanReviewData {
  optimizedUri: string;
  webpUri: string;
  cloudinaryUrl?: string;
  cloudinaryPublicId?: string;
  pdfPath?: string | null;
  ocrText: string;
  parsed: {
    merchant: string | null;
    amount: number | null;
    date: string | null;
    dueDate: string | null;
    referenceNumber: string | null;
    accountNumber: string | null;
    category: string | null;
    confidence: number;
    parsedVia: 'TEMPLATE_REGEX' | 'AI_GEMINI' | 'MANUAL';
  };
  fingerprint: string;
  isDuplicate: boolean;
}

interface ScannerState {
  isProcessing: boolean;
  reviewData: ScanReviewData | null;
  capturedUri: string | null;
  
  setProcessing: (processing: boolean) => void;
  setReviewData: (data: ScanReviewData | null) => void;
  setCapturedUri: (uri: string | null) => void;
  clearScan: () => void;
}

export const useScannerStore = create<ScannerState>((set) => ({
  isProcessing: false,
  reviewData: null,
  capturedUri: null,

  setProcessing: (isProcessing) => set({ isProcessing }),
  setReviewData: (reviewData) => set({ reviewData }),
  setCapturedUri: (capturedUri) => set({ capturedUri }),
  clearScan: () => set({ isProcessing: false, reviewData: null, capturedUri: null }),
}));

