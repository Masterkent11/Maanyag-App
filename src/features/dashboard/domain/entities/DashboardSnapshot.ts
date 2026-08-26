export type InsightSource = 'RULE_ENGINE' | 'GEMINI' | 'OPENAI' | 'CLAUDE';

export type CandidateStatus = 'PENDING' | 'CONFIRMED' | 'DISMISSED' | 'AUTO_CREATED';

export interface MonthlyExpenseSummary {
  currentMonthTotal: number;
  utilityTotal: number;
  categoryBreakdown: Record<string, number>;
  historicalMonths: { monthLabel: string; totalAmount: number; utilityAmount: number; transactionCount: number }[];
}

export interface ExpenseTrend {
  percentageChange: number;
  direction: 'UP' | 'DOWN' | 'FLAT';
  comparisonPeriodLabel: string;
  isFavorable: boolean;
}

export interface BudgetSummary {
  totalMonthlyLimit: number;
  totalSpent: number;
  remainingAmount: number;
  spentPercentage: number;
  thresholdState: 'HEALTHY' | 'WARNING_75' | 'CRITICAL_90' | 'BREACHED';
}

export interface UpcomingBill {
  id: string;
  merchantName: string;
  amount: number;
  dueDate: Date;
  status: 'OVERDUE' | 'DUE_TODAY' | 'UPCOMING';
  categoryKey: string;
  isUrgent: boolean;
}

export interface FinancialInsight {
  id: string;
  title: string;
  description: string;
  type: 'ANOMALY' | 'BUDGET_PREDICTION' | 'RECURRING_SUBSCRIPTION' | 'SAVINGS_OPPORTUNITY';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  source: InsightSource;
  confidenceScore: number;
  actionableLink?: string;
  generatedAt: Date;
  expiresAt: Date;
}

export interface SubscriptionCandidate {
  candidateId: string;
  merchantName: string;
  canonicalMerchantId: string;
  detectedMonthlyAmount: number;
  detectionSource: 'RECEIPT_OCR' | 'EXPENSE_PATTERN' | 'EMAIL_PARSE';
  confidenceScore: number;
  status: CandidateStatus;
  lastBillingDate: Date;
  nextEstimatedBillingDate: Date;
}

export interface RecentReceiptSummary {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  date: Date;
  referenceNumber: string;
}

export interface DashboardSnapshot {
  readModelId: string;
  generatedAt: Date;
  spendingSummary: MonthlyExpenseSummary;
  spendingTrend: ExpenseTrend;
  budgetProgress: BudgetSummary;
  upcomingBills: UpcomingBill[];
  recentReceipts: RecentReceiptSummary[];
  financialInsights: FinancialInsight[];
  subscriptionCandidates: SubscriptionCandidate[];
}
