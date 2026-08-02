# CODING STANDARDS & CONVENTIONS: Maanyag

## Naming Conventions
- **Files & Folders**: `kebab-case` or `camelCase` for utilities (`receiptRepository.ts`, `use-cases/createExpense.ts`), `PascalCase` for React components (`ExpenseCard.tsx`).
- **Interfaces & Types**: `PascalCase` without leading `I` (`ExpenseRepository`, `ReceiptDTO`).
- **Domain Entities**: `PascalCase` (`Expense`, `Receipt`, `Reminder`).

---

## Import Order Rules
1. External React / React Native imports (`react`, `react-native`, `expo-router`).
2. Core & Infrastructure (`@core/*`, `@infrastructure/*`).
3. Shared Design System & Components (`@shared/*`).
4. Feature Module Imports (`@features/*`).
5. Types & Interfaces.

---

## Error Handling Standards
Never suppress errors silently or return empty arrays without logging. Use `AppError` subclasses:
```typescript
import { AppError } from '@/core/errors/AppError';

export class OCRFailureError extends AppError {
  constructor(message: string, cause?: unknown) {
    super(message, 'OCR_FAILURE', 500, cause);
  }
}
```

---

## Testing Guidelines
- **Unit Tests**: Test Use Cases, Rule Engine Template Parsers, and Utility functions with `vitest` or `jest`.
- **Repository Integration Tests**: Mock SQLite DB connection to verify queries.
- **UI Tests**: Test primitive components using React Native Testing Library.
