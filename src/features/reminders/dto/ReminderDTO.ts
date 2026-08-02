export interface CreateReminderDTO {
  userId: string;
  billerName: string;
  amount: number;
  dueDate: string;
  isRecurring?: boolean;
}

export interface UpdateReminderDTO {
  id: string;
  billerName?: string;
  amount?: number;
  dueDate?: string;
  isRecurring?: boolean;
  paid?: boolean;
}
