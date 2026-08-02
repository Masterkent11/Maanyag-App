import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProcessScanPresetUseCase } from '../usecases/ProcessScanPresetUseCase';
import { ConfirmAndSaveReceiptUseCase, ConfirmSaveReceiptDTO } from '../usecases/ConfirmAndSaveReceiptUseCase';
import { useScannerStore } from '../store/scanner.store';

export function useScanPipelineMutation() {
  const setProcessing = useScannerStore((s) => s.setProcessing);
  const setReviewData = useScannerStore((s) => s.setReviewData);
  const clearScan = useScannerStore((s) => s.clearScan);
  const queryClient = useQueryClient();

  const scanPresetMutation = useMutation({
    mutationFn: async (preset: 'FIBECO' | 'WATER' | 'PLDT' | 'GCASH') => {
      setProcessing(true);
      return ProcessScanPresetUseCase.execute(preset);
    },
    onSuccess: (data) => {
      setReviewData(data);
      setProcessing(false);
    },
    onError: () => {
      setProcessing(false);
    },
  });

  const confirmSaveMutation = useMutation({
    mutationFn: async (dto: ConfirmSaveReceiptDTO) => {
      return ConfirmAndSaveReceiptUseCase.execute(dto);
    },
    onSuccess: () => {
      clearScan();
      queryClient.invalidateQueries({ queryKey: ['receipts'] });
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-metrics'] });
    },
  });

  return {
    scanPresetMutation,
    confirmSaveMutation,
  };
}
