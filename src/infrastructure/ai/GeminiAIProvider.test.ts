import { describe, it, expect } from 'vitest';
import { GeminiAIProvider } from './GeminiAIProvider';

describe('GeminiAIProvider Unit Tests', () => {
  const provider = new GeminiAIProvider();

  it('returns manual review fallback when API key is unconfigured', async () => {
    const result = await provider.extractReceiptData('FIBECO ELECTRIC P1840');
    expect(result).toBeDefined();
    expect(result.confidence).toBe(0.0);
    expect(result.parsedVia).toBe('MANUAL');
  });

  it('generates structured financial insights', async () => {
    const insights = await provider.generateInsights({
      totalAmount: 12560,
      categories: { Electricity: 1840, Water: 420, Food: 4500 },
    });
    expect(insights).toHaveLength(2);
    expect(insights[0].title).toBeDefined();
    expect(insights[0].description).toBeDefined();
  });
});
