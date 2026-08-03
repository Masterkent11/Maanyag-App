# 15 — ERROR HANDLING & RESILIENCE ARCHITECTURE

## Purpose
This document defines the unified error handling, exception taxonomy, logging standards, and fallback mechanisms across the Maanyag application.

## Scope
Applies to Domain exceptions, Infrastructure errors, Network sync failures, Hardware/Camera permissions, and UI Error Boundaries.

## Error Taxonomy & Classification

```
                          [ AppError (Base) ]
                                   |
         +-------------------------+-------------------------+
         |                         |                         |
[ DomainException ]      [ RepositoryException ]    [ NetworkException ]
 (Validation/Business)     (SQLite/DB Storage)       (Supabase/Cloud API)
```

### 1. Domain Exceptions (`src/core/errors/DomainException.ts`)
- Thrown when business rules or invariants are violated (e.g. invalid expense amount, negative budget limit).
- Handled gracefully in UI with informative messages.

### 2. Repository Exceptions (`src/core/errors/RepositoryException.ts`)
- Thrown during local SQLite disk operations, database schema mismatches, or transaction aborts.
- Logged silently to internal logger; UI receives clean fallback state.

### 3. Network & Sync Exceptions (`src/core/errors/NetworkException.ts`)
- Thrown during remote Supabase API timeouts, Cloudinary upload failures, or network disconnections.
- Handled by background sync queues; app operates seamlessly in offline mode.

## Custom Base Error Class

```typescript
// src/core/errors/AppError.ts
export abstract class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly originalError?: unknown
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class DomainException extends AppError {
  constructor(message: string, code = 'DOMAIN_RULE_VIOLATION') {
    super(message, code);
  }
}

export class RepositoryException extends AppError {
  constructor(message: string, originalError?: unknown) {
    super(message, 'DATABASE_ERROR', originalError);
  }
}
```

## Mandatory Rules

### What Is Allowed
- Catching exceptions in application hooks or UseCases and logging via core Logger (`Logger.error(...)`).
- Displaying user-friendly alert toasts or inline error labels when Domain Exceptions occur.
- Retrying transient network operations using TanStack React Query retry configs.

### What Is Strictly FORBIDDEN
- ❌ **No Silent Exception Swallowing**: Never write `try { ... } catch (e) {}` with an empty catch block!
- ❌ **No Dummy Fallback Suppressions**: Never return fake dummy zeroes (`0`) or empty objects to hide a fatal crash without logging the underlying stack trace.
- ❌ **No Leaking Raw Stack Traces to Users**: Raw SQL error messages (e.g. `sqlite error 19: UNIQUE constraint failed`) must NEVER be displayed to the user.

## UI Error Boundary Pattern
Wrap root screen containers in Error Boundaries to prevent full application crashes if a rendering glitch occurs.

```typescript
// src/shared/ui/ErrorBoundary.tsx
import React, { Component, ReactNode } from 'react';
import { View, Text, Button } from 'react-native';

interface Props { children: ReactNode; }
interface State { hasError: boolean; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Unhandled Render Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Something went wrong with this view.</Text>
          <Button title="Try Again" onPress={() => this.setState({ hasError: false })} />
        </View>
      );
    }
    return this.props.children;
  }
}
```

## Best Practices
- Always inspect log tracebacks thoroughly before diagnosing runtime errors.
- Categorize errors clearly so analytics/monitoring services can prioritize fatal infrastructure issues over user input typos.

## Common Mistakes
- Wrapping every single line of code in repetitive nested try-catch blocks.
- Throwing plain string literals (`throw "error"`) instead of typed `AppError` instances.

## Enterprise Recommendations
Ensure robust offline fallback. A network exception during cloud synchronization must NEVER prevent a user from saving an expense locally in SQLite.
