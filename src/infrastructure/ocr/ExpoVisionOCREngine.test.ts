import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ExpoVisionOCREngine } from './ExpoVisionOCREngine';
import TextRecognition from '@react-native-ml-kit/text-recognition';

vi.mock('@react-native-ml-kit/text-recognition', () => ({
  default: {
    recognize: vi.fn(),
  },
}));

vi.mock('../../core/logger', () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

describe('ExpoVisionOCREngine Unit Tests', () => {
  const ocrEngine = new ExpoVisionOCREngine();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('extracts text from image successfully using ML Kit', async () => {
    vi.mocked(TextRecognition.recognize).mockResolvedValue({
      text: 'FIBECO ELECTRIC BILL\nTOTAL AMOUNT: 1840.00',
      blocks: [],
    });

    const text = await ocrEngine.extractText('file://receipt.jpg');

    expect(text).toBe('FIBECO ELECTRIC BILL\nTOTAL AMOUNT: 1840.00');
    expect(TextRecognition.recognize).toHaveBeenCalledWith('file://receipt.jpg');
  });

  it('returns empty string when OCR fails or throws error', async () => {
    vi.mocked(TextRecognition.recognize).mockRejectedValue(new Error('Native OCR failed'));

    const text = await ocrEngine.extractText('file://invalid.jpg');

    expect(text).toBe('');
  });
});
