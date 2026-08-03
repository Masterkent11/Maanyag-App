import { describe, it, expect } from 'vitest';
import { GetAnalyticsSummaryUseCase } from './GetAnalyticsSummaryUseCase';
import { Expense } from '../../expenses/domain/Expense';

describe('GetAnalyticsSummaryUseCase', () => {
  const useCase = new GetAnalyticsSummaryUseCase();

  const mockExpenses: Expense[] = [
    {
      id: '1',
      userId: 'u1',
      title: 'FIBECO Electric',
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

  it('calculates total spent, top categories, and highest expense correctly', () => {
    const summary = useCase.execute(mockExpenses, 'Month');
    expect(summary.totalSpent).toBe(2000);
    expect(summary.topCategories.length).toBe(2);
    expect(summary.topCategories[0].category).toBe('Electricity');
    expect(summary.topCategories[0].amount).toBe(1500);
    expect(summary.topCategories[0].percentage).toBe(75);
    expect(summary.highestExpense?.title).toBe('FIBECO Electric');
    expect(summary.highestExpense?.amount).toBe(1500);
  });

  it('handles empty expense list safely without fabricated mock values', () => {
    const summary = useCase.execute([], 'Month');
    expect(summary.totalSpent).toBe(0);
    expect(summary.topCategories).toEqual([]);
    expect(summary.highestExpense).toBeNull();
  });
});
