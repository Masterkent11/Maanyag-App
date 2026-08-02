import { useQuery } from '@tanstack/react-query';
import { GetDashboardMetricsUseCase } from '../usecases/GetDashboardMetricsUseCase';
import { useDashboardStore } from '../store/dashboard.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { useEffect } from 'react';

export function useDashboardQuery() {
  const user = useAuth((s) => s.user);
  const setMetrics = useDashboardStore((s) => s.setMetrics);
  const monthlyTotal = useDashboardStore((s) => s.monthlyTotal);
  const utilityTotal = useDashboardStore((s) => s.utilityTotal);
  const receiptCount = useDashboardStore((s) => s.receiptCount);

  const query = useQuery({
    queryKey: ['dashboard-metrics', user?.id],
    queryFn: async () => {
      if (!user) return { monthlyTotal: 12560.00, utilityTotal: 3959.00, receiptCount: 6 };
      return GetDashboardMetricsUseCase.execute(user.id);
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (query.data) {
      setMetrics(query.data);
    }
  }, [query.data, setMetrics]);

  return {
    monthlyTotal,
    utilityTotal,
    receiptCount,
    isLoading: query.isLoading,
    refetch: query.refetch,
  };
}
