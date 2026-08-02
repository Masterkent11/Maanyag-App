import { CategoryType } from '../../features/expenses/domain/Expense';

export interface CategoryInfo {
  name: CategoryType;
  icon: string;
  tagalogName: string;
}

export const CATEGORY_METADATA: Record<CategoryType, CategoryInfo> = {
  Electricity: { name: 'Electricity', icon: '⚡', tagalogName: 'Kuryente' },
  Water: { name: 'Water', icon: '💧', tagalogName: 'Tubig' },
  Internet: { name: 'Internet', icon: '🌐', tagalogName: 'Internet' },
  Grocery: { name: 'Grocery', icon: '🛒', tagalogName: 'Grocery' },
  Food: { name: 'Food', icon: '🍔', tagalogName: 'Pagkain' },
  Transportation: { name: 'Transportation', icon: '🚗', tagalogName: 'Biyahe' },
  Shopping: { name: 'Shopping', icon: '🛍️', tagalogName: 'Shopping' },
  Healthcare: { name: 'Healthcare', icon: '🏥', tagalogName: 'Kalusugan' },
  Education: { name: 'Education', icon: '🎓', tagalogName: 'Edukasyon' },
  Entertainment: { name: 'Entertainment', icon: '🎬', tagalogName: 'Libangan' },
  Others: { name: 'Others', icon: '📦', tagalogName: 'Iba pa' },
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
