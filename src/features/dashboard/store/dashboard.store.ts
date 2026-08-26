import { create } from 'zustand';
import { DashboardSnapshot } from '../domain/entities/DashboardSnapshot';

interface DashboardState {
  snapshot: DashboardSnapshot | null;
  setSnapshot: (snapshot: DashboardSnapshot) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  snapshot: null,
  setSnapshot: (snapshot) => set({ snapshot }),
}));
