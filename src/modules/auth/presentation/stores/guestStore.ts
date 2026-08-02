import { create } from 'zustand';

interface GuestStoreState {
  isGuestMode: boolean;
  guestId: string | null;
  enableGuestMode: () => void;
  disableGuestMode: () => void;
}

export const useGuestStore = create<GuestStoreState>((set) => ({
  isGuestMode: false,
  guestId: null,
  enableGuestMode: () => set({ isGuestMode: true, guestId: 'guest_user_' + Date.now() }),
  disableGuestMode: () => set({ isGuestMode: false, guestId: null }),
}));
