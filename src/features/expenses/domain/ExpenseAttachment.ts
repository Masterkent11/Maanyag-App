export interface ExpenseAttachment {
  id: string;
  expenseId: string;
  uri: string;
  mimeType: string;
  fileName: string;
  fileSize: number; // Bytes
  createdAt: string;
}
