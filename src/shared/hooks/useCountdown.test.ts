import { describe, it, expect } from 'vitest';
import { computeCountdown } from './useCountdown';

describe('computeCountdown Unit Tests', () => {
  it('computes upcoming countdown label correctly', () => {
    const res = computeCountdown('Aug 10, 2026', '8:00 AM - 5:00 PM');
    expect(res.status).toBe('upcoming');
    expect(res.countdownLabel).toContain('Starts in');
  });

  it('computes live countdown label correctly', () => {
    const res = computeCountdown('Aug 5, 2026', '1:00 PM - 6:00 PM');
    expect(res.status).toBe('live');
    expect(res.countdownLabel).toContain('Live now');
  });

  it('computes active until midnight label correctly', () => {
    const res = computeCountdown('Aug 4, 2026', 'Active Notice (Until midnight)');
    expect(res.status).toBe('active');
    expect(res.countdownLabel).toBe('until midnight');
  });
});
