import { router } from 'expo-router';
import { INavigationService } from '../../application/ports/INavigationService';

export class ExpoRouterNavigationService implements INavigationService {
  public navigate(route: string): void {
    router.push(route as any);
  }

  public replace(route: string): void {
    router.replace(route as any);
  }

  public back(): void {
    router.back();
  }
}
