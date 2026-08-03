export const DashboardQueryKeys = {
  all: ['dashboard'] as const,
  snapshot: (userId?: string) => ['dashboard-snapshot', userId || 'all'] as const,
  metrics: (userId?: string) => ['dashboard-metrics', userId || 'all'] as const,
  summary: (userId?: string, yearMonth?: string) => ['dashboard-summary', userId || 'all', yearMonth || 'current'] as const,
  budgetProgress: (userId?: string) => ['budget-progress', userId || 'all'] as const,
  expenseTrend: (userId?: string) => ['expense-trend', userId || 'all'] as const,
  expenses: (userId?: string) => ['expenses', userId || 'all'] as const,
};
