import { ReceiptProcessingPipeline } from '../services/ReceiptProcessingPipeline';
import { ScanReviewData } from '../store/scanner.store';

export class ProcessScanPresetUseCase {
  static async execute(preset: 'FIBECO' | 'WATER' | 'PLDT' | 'GCASH'): Promise<ScanReviewData> {
    const pipeline = new ReceiptProcessingPipeline();
    let presetOcrText = '';

    if (preset === 'FIBECO') {
      presetOcrText = 'FIBECO ELECTRIC BILL\nTOTAL AMOUNT DUE: P 1,840.00\nREF NO: 88472910\nDUE DATE: 2026-08-15';
    } else if (preset === 'WATER') {
      presetOcrText = 'BUKIDNON WATER DISTRICT\nAMOUNT DUE: P 420.00\nACCOUNT NO: 004-9812\nDUE DATE: 2026-08-18';
    } else if (preset === 'PLDT') {
      presetOcrText = 'PLDT HOME FIBER\nTOTAL AMOUNT DUE: P 1,699.00\nACCOUNT NO: 1029384756\nDUE DATE: 2026-08-20';
    } else {
      presetOcrText = 'GCASH EXPRESS SEND\nAMOUNT: P 1,250.00\nREF NO: 204918239012\nDATE: 2026-08-01';
    }

    return pipeline.processReceiptPhoto('file://preset-receipt-sample.jpg', presetOcrText);
  }
}
