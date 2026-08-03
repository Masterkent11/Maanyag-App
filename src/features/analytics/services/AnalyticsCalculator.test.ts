import { describe, it, expect } from 'vitest';
import { AnalyticsCalculator } from './AnalyticsCalculator';
import { Expense } from '../../expenses/domain/Expense';

describe('AnalyticsCalculator Service', () => {
  const mockExpenses: Expense[] = [
    {
      id: '1',
      userId: 'u1',
      title: 'Electric Bill',
      amount: 1500,
      date: '2026-08-01',
      category: 'Electricity',
      isUtility: true,
      syncStatus: 'SYNCED',
      createdAt: '2026-08-01',
      updatedAt: '2026-08-01',
    },
    {
      id: '2',
      userId: 'u1',
      title: 'Water Bill',
      amount: 500,
      date: '2026-08-02',
      category: 'Water',
      isUtility: true,
      syncStatus: 'SYNCED',
      createdAt: '2026-08-02',
      updatedAt: '2026-08-02',
    },
  ];

  it('calculates average, highest, lowest, and cashflow correctly', () => {
    expect(AnalyticsCalculator.calculateAverageExpense(mockExpenses)).toBe(1000);
    expect(AnalyticsCalculator.calculateHighestExpense(mockExpenses)?.amount).toBe(1500);
    expect(AnalyticsCalculator.calculateLowestExpense(mockExpenses)?.amount).toBe(500);
    expect(AnalyticsCalculator.calculateCashflow(mockExpenses)).toBe(2000);
  });

  it('calculates growth percentage correctly', () => {
    expect(AnalyticsCalculator.calculateGrowthPercentage(2000, 1000)).toBe(100);
    expect(AnalyticsCalculator.calculateGrowthPercentage(500, 1000)).toBe(-50);
  });

  it('builds AnalyticsSummary without mock hardcoded fallbacks', () => {
    const summary = AnalyticsCalculator.buildSummary(mockExpenses, 'Month');
    expect(summary.totalSpent).toBe(2000);
    expect(summary.expenseCount).toBe(2);
    expect(summary.topCategories.length).toBe(2);
    expect(summary.trendPoints.length).toBe(6);
  });
});
