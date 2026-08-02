import { z } from 'zod';

export const reviewReceiptSchema = z.object({
  merchant: z.string().min(1, 'Merchant provider name is required'),
  amount: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Amount must be a valid number',
  }),
  referenceNumber: z.string().optional(),
  dueDate: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
});

export type ReviewReceiptFormData = z.infer<typeof reviewReceiptSchema>;
