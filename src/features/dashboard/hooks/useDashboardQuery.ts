import { useQuery } from '@tanstack/react-query';
import { dashboardContainer } from '../composition/DashboardContainer';
import { useDashboardStore } from '../store/dashboard.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { useEffect } from 'react';
import { DashboardSnapshot } from '../domain/entities/DashboardSnapshot';

export function useDashboardQuery() {
  const user = useAuth((s) => s.user);
  const setSnapshot = useDashboardStore((s) => s.setSnapshot);
  const snapshot = useDashboardStore((s) => s.snapshot);

  const query = useQuery<DashboardSnapshot>({
    queryKey: ['dashboard-snapshot', user?.id],
    queryFn: async () => {
      const activeUserId = user?.id || 'demo_user_1';
      return dashboardContainer.dashboardAggregator.getSnapshot(activeUserId);
    },
    staleTime: 0, // Always fetch fresh snapshot from SQLite source after invalidation
  });

  useEffect(() => {
    if (query.data) {
      setSnapshot(query.data);
    }
  }, [query.data, setSnapshot]);

  return {
    snapshot: snapshot || query.data || null,
    isLoading: query.isLoading,
    refetch: query.refetch,
  };
}
