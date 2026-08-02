import { IFeatureFlagService } from '../../application/ports/IFeatureFlagService';

export class InMemoryFeatureFlagService implements IFeatureFlagService {
  private flags = new Map<string, boolean>([
    ['GUEST_MODE', true],
    ['GOOGLE_AUTH', true],
    ['APPLE_AUTH', true],
    ['AI_INSIGHTS', true],
  ]);

  public isEnabled(flagKey: string): boolean {
    return this.flags.get(flagKey) ?? true;
  }
}
