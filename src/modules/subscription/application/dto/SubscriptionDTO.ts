export interface SubscriptionPlanDTO {
  id: 'monthly' | 'lifetime';
  name: string;
  price: string;
  badge?: string;
  savingsPercentage?: number;
}
