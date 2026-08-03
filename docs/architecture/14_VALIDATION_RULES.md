# 14 — VALIDATION RULES & FORM SCHEMAS

## Purpose
This document defines the validation standards, Zod schema patterns, and form boundary rules for user input across the Maanyag application.

## Scope
Applies to all form inputs, validation schemas (`src/features/*/validation/`), API payload verifications, and domain invariant checks.

## Validation Architecture
Validation occurs at two distinct boundaries:
1. **User Presentation Boundary**: Form inputs validated using **Zod Schemas** connected to `react-hook-form` via `@hookform/resolvers/zod`.
2. **Domain Invariant Boundary**: Pure TypeScript invariant guards inside Domain Entities or UseCases.

## Standard Validation Schema Rules
- Schema files MUST be located in `src/features/<feature>/validation/<feature>Schema.ts`.
- Every schema MUST export both the Zod schema object and the inferred TypeScript type.
- Error messages MUST be user-friendly, actionable, and localized via label constants.

## Standard Zod Schema Example

```typescript
// src/features/expenses/validation/expenseSchema.ts
import { z } from 'zod';

export const createExpenseSchema = z.object({
  title: z
    .string()
    .min(1, 'Expense name is required.')
    .max(80, 'Expense name cannot exceed 80 characters.'),
  amount: z
    .string()
    .min(1, 'Amount is required.')
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: 'Amount must be a valid positive number.',
    }),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be formatted as YYYY-MM-DD.'),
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
  isUtility: z.boolean().default(false),
  attachment: z.any().optional().nullable(),
});

export type CreateExpenseFormData = z.infer<typeof createExpenseSchema>;
```

## Form Integration Pattern in Components

```typescript
// Usage in ExpenseForm.tsx
const {
  control,
  handleSubmit,
  formState: { errors },
} = useForm<CreateExpenseFormData>({
  resolver: zodResolver(createExpenseSchema),
  defaultValues: {
    title: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: 'Electricity',
    isUtility: true,
  },
});
```

## Allowed
- Using Zod `refine()` or `superRefine()` for complex cross-field validation rules (e.g. confirming `endDate` is after `startDate`).
- Validating external API or database response objects using Zod before passing data to domain entities.

## Forbidden
- ❌ **No Manual Regex inside Components**: Never write ad-hoc regex string checks inside component `onChangeText` handlers.
- ❌ **No Unvalidated Data Ingestion**: Never save user input directly to SQLite without validating against a Zod schema.

## Best Practices
- Keep validation schemas declarative and co-located within feature `validation/` directories.
- Share generic validator primitives (e.g. email, currency format) in `src/shared/utils/validation.ts`.

## Common Mistakes
- Hardcoding validation error strings inside component rendering functions.
- Performing form validation inside custom database repositories.

## Enterprise Recommendations
Enforce strict schema validation on all incoming external data (Supabase cloud sync, camera OCR JSON outputs, document picker results) to ensure corrupt data never penetrates the domain layer.
