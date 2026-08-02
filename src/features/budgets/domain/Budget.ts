export interface Budget {
  id: string;
  userId: string;
  category: string;
  monthlyLimit: number;
  spentAmount?: number;
  isArchived: boolean;
  syncStatus?: 'PENDING' | 'QUEUED' | 'SYNCED' | 'FAILED';
  createdAt: string;
  updatedAt: string;
}
