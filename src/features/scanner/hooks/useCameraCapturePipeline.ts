import { useEffect } from 'react';
import { useScannerStore } from '../store/scanner.store';
import { useScanPipelineMutation } from './useScanPipelineMutation';

export function useCameraCapturePipeline() {
  const capturedUri = useScannerStore((s) => s.capturedUri);
  const setCapturedUri = useScannerStore((s) => s.setCapturedUri);
  const { processCameraCaptureMutation } = useScanPipelineMutation();

  useEffect(() => {
    if (capturedUri) {
      const uriToProcess = capturedUri;
      setCapturedUri(null);
      processCameraCaptureMutation.mutate(uriToProcess);
    }
  }, [capturedUri, setCapturedUri, processCameraCaptureMutation]);

  return {
    isProcessing: processCameraCaptureMutation.isPending,
  };
}
