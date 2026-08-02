import { useQuery } from '@tanstack/react-query';
import { GetReceiptsUseCase } from '../usecases/GetReceiptsUseCase';
import { useReceiptStore } from '../store/receipt.store';
import { useAuth } from '../../auth/hooks/useAuth';
import { useEffect } from 'react';

export function useReceiptsQuery() {
  const user = useAuth((s) => s.user);
  const setReceipts = useReceiptStore((s) => s.setReceipts);
  const receipts = useReceiptStore((s) => s.receipts);
  const searchQuery = useReceiptStore((s) => s.searchQuery);

  const query = useQuery({
    queryKey: ['receipts', user?.id],
    queryFn: async () => {
      if (!user) return [];
      return GetReceiptsUseCase.execute(user.id);
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (query.data) {
      setReceipts(query.data);
    }
  }, [query.data, setReceipts]);

  const filtered = receipts.filter((r) => {
    const q = searchQuery.toLowerCase();
    return (
      (r.merchant || '').toLowerCase().includes(q) ||
      (r.referenceNumber || '').toLowerCase().includes(q) ||
      (r.rawOcrText || '').toLowerCase().includes(q)
    );
  });

  return {
    receipts: filtered,
    totalCount: receipts.length,
    isLoading: query.isLoading,
  };
}
