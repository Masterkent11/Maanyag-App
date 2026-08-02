export interface User {
  id: string;
  email: string | null;
  displayName: string | null;
  avatarUrl?: string | null;
  currency?: string;
  language?: string;
  isAnonymous: boolean;
  createdAt: string;
  updatedAt: string;
}
