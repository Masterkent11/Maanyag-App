import { CategoryType } from '../../features/expenses/domain/Expense';

export interface CategoryInfo {
  name: CategoryType;
  icon: string; // Lucide icon component name (e.g. 'Zap', 'Droplets')
  tagalogName: string;
}

export const CATEGORY_METADATA: Record<CategoryType, CategoryInfo> = {
  Electricity: { name: 'Electricity', icon: 'Zap', tagalogName: 'Kuryente' },
  Water: { name: 'Water', icon: 'Droplets', tagalogName: 'Tubig' },
  Internet: { name: 'Internet', icon: 'Wifi', tagalogName: 'Internet' },
  Grocery: { name: 'Grocery', icon: 'ShoppingCart', tagalogName: 'Grocery' },
  Food: { name: 'Food', icon: 'UtensilsCrossed', tagalogName: 'Pagkain' },
  Transportation: { name: 'Transportation', icon: 'Car', tagalogName: 'Biyahe' },
  Shopping: { name: 'Shopping', icon: 'ShoppingBag', tagalogName: 'Shopping' },
  Healthcare: { name: 'Healthcare', icon: 'HeartPulse', tagalogName: 'Kalusugan' },
  Education: { name: 'Education', icon: 'GraduationCap', tagalogName: 'Edukasyon' },
  Entertainment: { name: 'Entertainment', icon: 'Clapperboard', tagalogName: 'Libangan' },
  Others: { name: 'Others', icon: 'MoreHorizontal', tagalogName: 'Iba pa' },
};

export const CATEGORY_LIST: (CategoryType | 'All')[] = [
  'All',
  'Electricity',
  'Water',
  'Internet',
  'Grocery',
  'Food',
  'Transportation',
  'Shopping',
  'Others',
];

export const CATEGORIES = [
  { id: 'Electricity', label: 'Electricity' },
  { id: 'Water', label: 'Water' },
  { id: 'Internet', label: 'Internet' },
  { id: 'Grocery', label: 'Grocery' },
  { id: 'Food', label: 'Food' },
  { id: 'Transportation', label: 'Transportation' },
  { id: 'Shopping', label: 'Shopping' },
  { id: 'Healthcare', label: 'Healthcare' },
  { id: 'Education', label: 'Education' },
  { id: 'Entertainment', label: 'Entertainment' },
  { id: 'Others', label: 'Others' },
];
