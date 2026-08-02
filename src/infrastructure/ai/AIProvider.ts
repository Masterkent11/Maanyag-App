import { ParsedReceiptData } from '../../features/receipts/domain/Receipt';

export interface AIProvider {
  name: string;
  extractReceiptData(ocrText: string): Promise<ParsedReceiptData>;
}
