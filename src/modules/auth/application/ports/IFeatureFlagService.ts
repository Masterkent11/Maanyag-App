export interface IFeatureFlagService {
  isEnabled(flagKey: string): boolean;
}
