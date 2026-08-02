import { create } from 'zustand';
import { Receipt } from '../domain/Receipt';

interface ReceiptState {
  receipts: Receipt[];
  searchQuery: string;
  selectedReceipt: Receipt | null;
  
  setReceipts: (receipts: Receipt[]) => void;
  setSearchQuery: (query: string) => void;
  setSelectedReceipt: (receipt: Receipt | null) => void;
  addReceipt: (receipt: Receipt) => void;
  deleteReceipt: (id: string, userId: string) => Promise<void>;
}

export const useReceiptStore = create<ReceiptState>((set) => ({
  receipts: [],
  searchQuery: '',
  selectedReceipt: null,

  setReceipts: (receipts) => set({ receipts }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedReceipt: (selectedReceipt) => set({ selectedReceipt }),
  addReceipt: (receipt) => set((state) => ({ receipts: [receipt, ...state.receipts] })),
  deleteReceipt: async (id) => {
    set((state) => ({ receipts: state.receipts.filter((r) => r.id !== id), selectedReceipt: null }));
  },
}));
