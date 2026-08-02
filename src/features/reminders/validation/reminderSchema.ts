import { z } from 'zod';

export const reminderFormSchema = z.object({
  billerName: z.string().min(1, 'Please enter a valid biller or merchant name.'),
  amount: z
    .string()
    .min(1, 'Please enter an amount.')
    .refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
      message: 'Please enter a positive numeric bill amount.',
    }),
  dueDate: z
    .string()
    .min(1, 'Please select or enter a due date.')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Due date must follow YYYY-MM-DD format.'),
  isRecurring: z.boolean().default(false),
});

export type ReminderFormData = z.infer<typeof reminderFormSchema>;
