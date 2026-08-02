import { create } from 'zustand';

interface SubscriptionStoreState {
  selectedPlanId: 'lifetime' | 'monthly';
  isPurchasing: boolean;
  isPro: boolean;
  error: string | null;
  setSelectedPlanId: (planId: 'lifetime' | 'monthly') => void;
  setPurchasing: (isPurchasing: boolean) => void;
  setPro: (isPro: boolean) => void;
  setError: (error: string | null) => void;
}

export const useSubscriptionStore = create<SubscriptionStoreState>((set) => ({
  selectedPlanId: 'lifetime',
  isPurchasing: false,
  isPro: false,
  error: null,
  setSelectedPlanId: (selectedPlanId) => set({ selectedPlanId }),
  setPurchasing: (isPurchasing) => set({ isPurchasing }),
  setPro: (isPro) => set({ isPro }),
  setError: (error) => set({ error }),
}));
