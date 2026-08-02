import { z } from 'zod';

export const createExpenseSchema = z.object({
  title: z.string().min(1, 'Expense title is required'),
  amount: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Amount must be a positive number',
  }),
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
});

export type CreateExpenseFormData = z.infer<typeof createExpenseSchema>;
