import { z } from 'zod';

export const createExpenseSchema = z.object({
  title: z.string().min(3, 'Expense title must be at least 3 characters'),
  amount: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Amount must be greater than 0',
  }),
  date: z.string().min(1, 'Date is required'),
  category: z.enum([
    'Electricity',
    'Water',
    'Internet',
    'Grocery',
    'Food',
    'Transportation',
    'Shopping',
    'Healthcare',
    'Education',
    'Entertainment',
    'Others',
  ]),
  isUtility: z.boolean().default(true),
  attachment: z
    .object({
      uri: z.string(),
      mimeType: z.string(),
      fileName: z.string(),
      fileSize: z.number(),
    })
    .optional()
    .nullable(),
});

export type CreateExpenseFormData = z.infer<typeof createExpenseSchema>;

