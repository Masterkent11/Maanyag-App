import { ReceiptRepositoryFactory } from '../../receipts/repositories/ReceiptRepositoryFactory';
import { ExpenseRepositoryFactory } from '../../expenses/repositories/ExpenseRepositoryFactory';
import { NotificationService } from '../../../core/notifications/NotificationService';
import { ScanReviewData } from '../store/scanner.store';

export interface ConfirmSaveReceiptDTO {
  userId: string;
  reviewData: ScanReviewData;
  merchant: string;
  amount: number;
  referenceNumber?: string;
  dueDate?: string;
  category: string;
}

export class ConfirmAndSaveReceiptUseCase {
  static async execute(dto: ConfirmSaveReceiptDTO): Promise<void> {
    const receiptRepo = ReceiptRepositoryFactory.getRepository();
    const expenseRepo = ExpenseRepositoryFactory.getRepository();

    const receiptId = 'rcpt_' + Date.now();

    // 1. Save Receipt to local SQLite
    await receiptRepo.create({
      id: receiptId,
      userId: dto.userId,
      originalImagePath: dto.reviewData.optimizedUri,
      webpImagePath: dto.reviewData.webpUri,
      cloudinaryUrl: dto.reviewData.cloudinaryUrl || null,
      cloudinaryPublicId: dto.reviewData.cloudinaryPublicId || null,
      rawOcrText: dto.reviewData.ocrText,
      parsedJson: {
        merchant: dto.merchant,
        amount: dto.amount,
        date: new Date().toISOString().split('T')[0],
        dueDate: dto.dueDate || null,
        referenceNumber: dto.referenceNumber || null,
        accountNumber: null,
        category: dto.category,
        confidence: dto.reviewData.parsed.confidence,
        parsedVia: dto.reviewData.parsed.parsedVia,
      },
      merchant: dto.merchant,
      amount: dto.amount,
      date: new Date().toISOString().split('T')[0],
      dueDate: dto.dueDate || null,
      referenceNumber: dto.referenceNumber || null,
      fingerprint: dto.reviewData.fingerprint,
      confidenceScore: dto.reviewData.parsed.confidence,
    });

    // 2. Create Expense
    await expenseRepo.create({
      id: 'exp_' + Date.now(),
      userId: dto.userId,
      receiptId,
      title: dto.merchant || 'Scanned Receipt',
      amount: dto.amount,
      category: dto.category as any,
      date: new Date().toISOString().split('T')[0],
      isUtility: true,
    });

    // 3. Schedule Reminders
    if (dto.dueDate) {
      await NotificationService.scheduleBillReminders(dto.merchant, dto.amount, dto.dueDate);
    }
  }
}
