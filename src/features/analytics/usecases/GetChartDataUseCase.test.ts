import { describe, it, expect } from 'vitest';
import { GetChartDataUseCase } from './GetChartDataUseCase';
import { Expense } from '../../expenses/domain/Expense';

describe('GetChartDataUseCase', () => {
  const useCase = new GetChartDataUseCase();

  const mockExpenses: Expense[] = [
    {
      id: '1',
      userId: 'u1',
      title: 'Electricity',
      amount: 1200,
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
      title: 'Water',
      amount: 400,
      date: '2026-08-02',
      category: 'Water',
      isUtility: true,
      syncStatus: 'SYNCED',
      createdAt: '2026-08-02',
      updatedAt: '2026-08-02',
    },
  ];

  it('aggregates chart data by Day', () => {
    const points = useCase.execute(mockExpenses, 'Day');
    expect(points.length).toBe(7); // Sun - Sat
    expect(points.some((p) => p.value > 0)).toBe(true);
  });

  it('aggregates chart data by Week', () => {
    const points = useCase.execute(mockExpenses, 'Week');
    expect(points.length).toBe(4);
  });

  it('aggregates chart data by Year', () => {
    const points = useCase.execute(mockExpenses, 'Year');
    expect(points.length).toBe(4);
  });

  it('handles empty expense list gracefully without hardcoded mock numbers', () => {
    const points = useCase.execute([], 'Month');
    expect(points.every((p) => p.value === 0)).toBe(true);
  });
});
