import { create } from 'zustand';

export type CurrencyCode = 'PHP' | 'USD' | 'EUR' | 'GBP' | 'JPY';
export type LanguageCode = 'en' | 'fil' | 'ceb';

export interface SettingsStoreState {
  currency: CurrencyCode;
  currencySymbol: string;
  language: LanguageCode;
  billAlertsEnabled: boolean;
  setCurrency: (code: CurrencyCode) => void;
  setLanguage: (code: LanguageCode) => void;
  toggleBillAlerts: (enabled: boolean) => void;
}

const CURRENCY_SYMBOL_MAP: Record<CurrencyCode, string> = {
  PHP: '₱',
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
};

export const useSettingsStore = create<SettingsStoreState>((set) => ({
  currency: 'PHP',
  currencySymbol: '₱',
  language: 'en',
  billAlertsEnabled: true,
  setCurrency: (code) =>
    set({
      currency: code,
      currencySymbol: CURRENCY_SYMBOL_MAP[code] || '₱',
    }),
  setLanguage: (code) => set({ language: code }),
  toggleBillAlerts: (enabled) => set({ billAlertsEnabled: enabled }),
}));
