import { FinancialInsight } from '../../domain/entities/DashboardSnapshot';

export class AICacheService {
  private static cache: Map<string, { insights: FinancialInsight[]; expiresAt: number }> = new Map();

  public static generateFingerprint(payload: object): string {
    const jsonStr = JSON.stringify(payload);
    let hash = 0;
    for (let i = 0; i < jsonStr.length; i++) {
      const char = jsonStr.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return `fp_${Math.abs(hash)}`;
  }

  public static getCached(fingerprint: string): FinancialInsight[] | null {
    const entry = this.cache.get(fingerprint);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(fingerprint);
      return null;
    }
    return entry.insights;
  }

  public static setCache(fingerprint: string, insights: FinancialInsight[], ttlMs = 1000 * 60 * 30): void {
    this.cache.set(fingerprint, {
      insights,
      expiresAt: Date.now() + ttlMs,
    });
  }
}
