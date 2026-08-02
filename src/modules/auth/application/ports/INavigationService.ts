export interface INavigationService {
  navigate(route: string): void;
  replace(route: string): void;
  back(): void;
}
