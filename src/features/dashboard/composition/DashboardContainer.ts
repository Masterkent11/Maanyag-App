import { SQLiteExpenseRepository } from '../../expenses/repositories/SQLiteExpenseRepository';
import { SQLiteBudgetRepository } from '../../budgets/repositories/SQLiteBudgetRepository';
import { SQLiteReminderRepository } from '../../reminders/repositories/SQLiteReminderRepository';
import { SQLiteReceiptRepository } from '../../receipts/repositories/SQLiteReceiptRepository';
import { SQLiteAIInsightRepository } from '../repositories/SQLiteAIInsightRepository';
import { GeminiAIProvider } from '../../../infrastructure/ai/GeminiAIProvider';
import { GetMonthlyExpenseSummaryUseCase } from '../usecases/GetMonthlyExpenseSummaryUseCase';
import { GetExpenseTrendUseCase } from '../usecases/GetExpenseTrendUseCase';
import { GetBudgetProgressUseCase } from '../usecases/GetBudgetProgressUseCase';
import { GetUpcomingRemindersUseCase } from '../usecases/GetUpcomingRemindersUseCase';
import { GetRecentReceiptsUseCase } from '../usecases/GetRecentReceiptsUseCase';
import { GenerateFinancialInsightsUseCase } from '../usecases/GenerateFinancialInsightsUseCase';
import { DashboardAggregatorService } from '../application/services/DashboardAggregatorService';

export class DashboardContainer {
  private static instance: DashboardContainer;

  public readonly monthlySummaryUC: GetMonthlyExpenseSummaryUseCase;
  public readonly trendUC: GetExpenseTrendUseCase;
  public readonly budgetProgressUC: GetBudgetProgressUseCase;
  public readonly upcomingRemindersUC: GetUpcomingRemindersUseCase;
  public readonly recentReceiptsUC: GetRecentReceiptsUseCase;
  public readonly insightsUC: GenerateFinancialInsightsUseCase;
  public readonly dashboardAggregator: DashboardAggregatorService;

  private constructor() {
    const expenseRepo = new SQLiteExpenseRepository();
    const budgetRepo = SQLiteBudgetRepository;
    const reminderRepo = SQLiteReminderRepository;
    const receiptRepo = new SQLiteReceiptRepository();
    const aiInsightRepo = SQLiteAIInsightRepository;
    const aiProvider = new GeminiAIProvider();

    this.monthlySummaryUC = new GetMonthlyExpenseSummaryUseCase(expenseRepo);
    this.trendUC = new GetExpenseTrendUseCase(expenseRepo);
    this.budgetProgressUC = new GetBudgetProgressUseCase(budgetRepo, expenseRepo);
    this.upcomingRemindersUC = new GetUpcomingRemindersUseCase(reminderRepo);
    this.recentReceiptsUC = new GetRecentReceiptsUseCase(receiptRepo);
    this.insightsUC = new GenerateFinancialInsightsUseCase(aiInsightRepo, aiProvider, expenseRepo);

    this.dashboardAggregator = new DashboardAggregatorService(
      this.monthlySummaryUC,
      this.trendUC,
      this.budgetProgressUC,
      this.upcomingRemindersUC,
      this.recentReceiptsUC,
      this.insightsUC
    );
  }

  public static getInstance(): DashboardContainer {
    if (!DashboardContainer.instance) {
      DashboardContainer.instance = new DashboardContainer();
    }
    return DashboardContainer.instance;
  }
}

export const dashboardContainer = DashboardContainer.getInstance();
