import { useMemo } from 'react';
import { Expense } from '../../expenses/domain/Expense';
import { AnalyticsSummary, Timeframe } from '../domain/AnalyticsSummary';
import { GetAnalyticsSummaryUseCase } from '../usecases/GetAnalyticsSummaryUseCase';

const getAnalyticsSummaryUseCase = new GetAnalyticsSummaryUseCase();

export function useAnalytics(expenses: Expense[], timeframe: Timeframe = 'Month') {
  const summary: AnalyticsSummary = useMemo(() => {
    return getAnalyticsSummaryUseCase.execute(expenses, timeframe);
  }, [expenses, timeframe]);

  return {
    summary,
    isLoading: false,
    error: null,
  };
}
