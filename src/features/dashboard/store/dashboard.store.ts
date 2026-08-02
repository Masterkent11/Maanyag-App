import { create } from 'zustand';

interface DashboardState {
  monthlyTotal: number;
  utilityTotal: number;
  receiptCount: number;
  setMetrics: (data: { monthlyTotal: number; utilityTotal: number; receiptCount: number }) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  monthlyTotal: 12560.00,
  utilityTotal: 3959.00,
  receiptCount: 6,

  setMetrics: (data) => set(data),
}));
