import { create } from 'zustand';

interface OnboardingStoreState {
  currentPageIndex: number;
  isCompleted: boolean;
  setPageIndex: (index: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  setCompleted: (completed: boolean) => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingStoreState>((set, get) => ({
  currentPageIndex: 0,
  isCompleted: false,
  setPageIndex: (index) => set({ currentPageIndex: index }),
  nextPage: () => set({ currentPageIndex: get().currentPageIndex + 1 }),
  prevPage: () => set({ currentPageIndex: Math.max(0, get().currentPageIndex - 1) }),
  setCompleted: (completed) => set({ isCompleted: completed }),
  reset: () => set({ currentPageIndex: 0 }),
}));
