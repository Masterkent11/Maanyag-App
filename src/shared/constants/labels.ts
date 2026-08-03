import { useSettingsStore, LanguageCode } from '../stores/settings.store';

const TRANSLATIONS = {
  en: {
    app: {
      name: 'Maanyag',
      tagline: 'Smart Expense Tracker & Digital Receipt Wallet',
    },
    dashboard: {
      greeting: 'Welcome,',
      defaultUser: 'Kent',
      monthlyLabel: 'This Month Spending',
      upcomingTitle: 'Upcoming Bills',
      recentReceiptsTitle: 'Recent Receipts',
      seeAll: 'See All',
      vaultLink: 'Vault',
      todayGroup: 'Today',
      yesterdayGroup: 'Yesterday',
    },
    expenses: {
      screenTitle: 'Expense Stats',
      addExpenseBtn: '+ Add Expense',
      searchPlaceholder: 'Search expenses by title...',
      emptyStateText: 'No expenses found.',
      modalTitle: 'Add New Expense',
      titlePlaceholder: 'Expense Title (e.g. FIBECO Bill)',
      amountPlaceholder: 'Amount (e.g. 1840.00)',
      utilityLabel: 'Utility Bill',
      cancelBtn: 'Cancel',
      saveBtn: 'Save Expense',
    },
    receipts: {
      screenTitle: 'Digital Receipt Vault',
      searchPlaceholder: 'Search by merchant, ref #, or text...',
      archivedCount: (count: number) => `${count} Archived`,
      detailTitle: 'Verify Extracted Receipt',
      discardBtn: 'Discard',
      confirmBtn: 'Confirm & Archive',
    },
    scanner: {
      framePrompt: 'Position Receipt Within Frame',
      scannerTitle: 'Receipt OCR Scanner',
      scannerSub: 'Select sample bill preset to test live OCR pipeline:',
      warningDuplicate: 'Warning: Fingerprint indicates duplicate receipt!',
    },
    reminders: {
      screenTitle: 'Bill Due Reminders',
      subText: 'Never lose proof of payment or miss a utility due date',
      subtitle: 'Never lose proof of payment or miss a utility due date',
      alertBtnText: 'Alert On',
      alertActive: 'Alert On',
      dueDateLabel: (date: string) => `Due Date: ${date}`,
      alertScheduledTitle: 'Alert Scheduled',
      alertScheduledBody: (biller: string, count: number) => `Expo notifications active for ${biller} (${count} alerts scheduled).`,
    },
  },
  fil: {
    app: {
      name: 'Maanyag',
      tagline: 'Smart Expense Tracker & Digital Receipt Wallet',
    },
    dashboard: {
      greeting: 'Kumusta,',
      defaultUser: 'Kent',
      monthlyLabel: 'Gastos ngayong buwan',
      upcomingTitle: 'Mga darating na bayarin',
      recentReceiptsTitle: 'Kamakailang resibo',
      seeAll: 'Tingnan lahat',
      vaultLink: 'Vault',
      todayGroup: 'Ngayon',
      yesterdayGroup: 'Kahapon',
    },
    expenses: {
      screenTitle: 'Expense Stats',
      addExpenseBtn: '+ Magdagdag ng Gastos',
      searchPlaceholder: 'Maghanap ng gastos...',
      emptyStateText: 'Walang nahanap na gastos.',
      modalTitle: 'Magdagdag ng Bagong Gastos',
      titlePlaceholder: 'Pamagat ng Gastos (hal. FIBECO Bill)',
      amountPlaceholder: 'Halaga (hal. 1840.00)',
      utilityLabel: 'Utility Bill',
      cancelBtn: 'Kanselahin',
      saveBtn: 'I-save ang Gastos',
    },
    receipts: {
      screenTitle: 'Digital Receipt Vault',
      searchPlaceholder: 'Maghanap ng merchant...',
      archivedCount: (count: number) => `${count} Naka-archive`,
      detailTitle: 'Suriin ang Resibo',
      discardBtn: 'Ibalik',
      confirmBtn: 'Kumpirmahin & I-archive',
    },
    scanner: {
      framePrompt: 'Iposisyon ang Resibo sa Loob ng Frame',
      scannerTitle: 'Receipt Scanner',
      scannerSub: 'Pumili ng sample bill:',
      warningDuplicate: 'Babala: May katulad na resibo!',
    },
    reminders: {
      screenTitle: 'Paalala sa Bayarin',
      subText: 'Huwag kailanman mawalan ng resibo o makaligtaan ang due date',
      subtitle: 'Huwag kailanman mawalan ng resibo o makaligtaan ang due date',
      alertBtnText: 'Alert Naka-on',
      alertActive: 'Alert Naka-on',
      dueDateLabel: (date: string) => `Due Date: ${date}`,
      alertScheduledTitle: 'Naka-schedule na Alert',
      alertScheduledBody: (biller: string, count: number) => `Aktibo ang notification para sa ${biller}.`,
    },
  },
  ceb: {
    app: {
      name: 'Maanyag',
      tagline: 'Smart Expense Tracker & Digital Receipt Wallet',
    },
    dashboard: {
      greeting: 'Maayong adlaw,',
      defaultUser: 'Kent',
      monthlyLabel: 'Gasto karong bulana',
      upcomingTitle: 'Mga umaabot nga bayrunon',
      recentReceiptsTitle: 'Mga bag-ong resibo',
      seeAll: 'Tan-awa tanan',
      vaultLink: 'Vault',
      todayGroup: 'Karon',
      yesterdayGroup: 'Gahapon',
    },
    expenses: {
      screenTitle: 'Expense Stats',
      addExpenseBtn: '+ Puno ug Gasto',
      searchPlaceholder: 'Pangitaa ang gasto...',
      emptyStateText: 'Walay nakit-an nga gasto.',
      modalTitle: 'Puno ug Bag-ong Gasto',
      titlePlaceholder: 'Ngalan sa Gasto (hal. FIBECO Bill)',
      amountPlaceholder: 'Pila ang bayad (hal. 1840.00)',
      utilityLabel: 'Utility Bill',
      cancelBtn: 'Kanselaha',
      saveBtn: 'I-save ang Gasto',
    },
    receipts: {
      screenTitle: 'Digital Receipt Vault',
      searchPlaceholder: 'Pangitaa ang resibo...',
      archivedCount: (count: number) => `${count} Naka-archive`,
      detailTitle: 'Tan-awa ang Resibo',
      discardBtn: 'Ilabay',
      confirmBtn: 'Kumpirmaha & I-archive',
    },
    scanner: {
      framePrompt: 'Ibutang ang Resibo sa Frame',
      scannerTitle: 'Receipt Scanner',
      scannerSub: 'Pili og sample bill:',
      warningDuplicate: 'Pahidaan: Naa na kini nga resibo!',
    },
    reminders: {
      screenTitle: 'Pahinumdom sa Bayrunon',
      subText: 'Ayaw kalimti ang due date sa imong bayrunon',
      subtitle: 'Ayaw kalimti ang due date sa imong bayrunon',
      alertBtnText: 'Naka-on ang Alert',
      alertActive: 'Naka-on ang Alert',
      dueDateLabel: (date: string) => `Due Date: ${date}`,
      alertScheduledTitle: 'Alert Naka-schedule',
      alertScheduledBody: (biller: string, count: number) => `Aktibo ang notification sa ${biller}.`,
    },
  },
};

export function getLabels(language: LanguageCode = 'en') {
  return TRANSLATIONS[language] || TRANSLATIONS.en;
}

export function useLabels() {
  const language = useSettingsStore((s) => s.language);
  return getLabels(language);
}

export const labels = TRANSLATIONS.en;
