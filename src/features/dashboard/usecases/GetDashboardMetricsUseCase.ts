import { GetExpensesUseCase } from '../../expenses/usecases/GetExpensesUseCase';
import { SQLiteReceiptRepository } from '../../receipts/repositories/SQLiteReceiptRepository';

export interface DashboardMetrics {
  monthlyTotal: number;
  utilityTotal: number;
  receiptCount: number;
}

export class GetDashboardMetricsUseCase {
  static async execute(userId: string): Promise<DashboardMetrics> {
    const receiptRepo = new SQLiteReceiptRepository();
    const expenses = await GetExpensesUseCase.execute(userId);
    const receipts = await receiptRepo.getAll(userId);

    const monthlyTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
    const utilityTotal = expenses.filter((e) => e.isUtility).reduce((sum, e) => sum + e.amount, 0);

    return {
      monthlyTotal,
      utilityTotal,
      receiptCount: receipts.length,
    };
  }
}
