export interface CanonicalMerchant {
  id: string;
  displayName: string;
  category: string;
  logoUrl?: string;
}

export class MerchantNormalizerService {
  private static readonly RULES: { pattern: RegExp; canonical: CanonicalMerchant }[] = [
    { pattern: /NETFLIX/i, canonical: { id: 'NETFLIX', displayName: 'Netflix', category: 'Subscription' } },
    { pattern: /SPOTIFY/i, canonical: { id: 'SPOTIFY', displayName: 'Spotify', category: 'Subscription' } },
    { pattern: /GCASH|G-CASH/i, canonical: { id: 'GCASH', displayName: 'GCash', category: 'Financial Service' } },
    { pattern: /FIBECO/i, canonical: { id: 'FIBECO', displayName: 'FIBECO Electricity', category: 'Utilities' } },
    { pattern: /PLDT/i, canonical: { id: 'PLDT', displayName: 'PLDT Home Fiber', category: 'Utilities' } },
    { pattern: /BUKIDNON WATER|BWD/i, canonical: { id: 'BUKIDNON_WATER', displayName: 'Bukidnon Water', category: 'Utilities' } },
    { pattern: /GLOBE/i, canonical: { id: 'GLOBE', displayName: 'Globe Telecom', category: 'Utilities' } },
  ];

  public static normalize(rawMerchant: string): CanonicalMerchant {
    for (const rule of MerchantNormalizerService.RULES) {
      if (rule.pattern.test(rawMerchant)) return rule.canonical;
    }
    return {
      id: rawMerchant.toUpperCase().replace(/\s+/g, '_'),
      displayName: rawMerchant,
      category: 'General',
    };
  }
}
