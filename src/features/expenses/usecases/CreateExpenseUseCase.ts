import { ExpenseRepositoryFactory } from '../repositories/ExpenseRepositoryFactory';
import { Expense, CategoryType } from '../domain/Expense';

export interface CreateExpenseDTO {
  userId: string;
  title: string;
  amount: number;
  category: CategoryType;
  date?: string;
  isUtility?: boolean;
  attachment?: {
    uri: string;
    mimeType: string;
    fileName: string;
    fileSize: number;
  } | null;
}

export class CreateExpenseUseCase {
  static async execute(dto: CreateExpenseDTO): Promise<Expense> {
    const repo = ExpenseRepositoryFactory.getRepository();
    const expenseId = 'exp_' + Date.now();

    const attachmentEntity = dto.attachment
      ? {
          id: 'att_' + Date.now(),
          expenseId,
          uri: dto.attachment.uri,
          mimeType: dto.attachment.mimeType,
          fileName: dto.attachment.fileName,
          fileSize: dto.attachment.fileSize,
          createdAt: new Date().toISOString(),
        }
      : null;

    return repo.create({
      id: expenseId,
      userId: dto.userId,
      title: dto.title,
      amount: dto.amount,
      category: dto.category,
      date: dto.date || new Date().toISOString().split('T')[0],
      isUtility: dto.isUtility ?? true,
      attachment: attachmentEntity,
    });
  }
}

