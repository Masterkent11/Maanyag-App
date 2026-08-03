export interface Remindable {
  id: string;
  title: string;
  targetDate: string;
  locationLabel?: string;
  isSubscribed?: boolean;
}
