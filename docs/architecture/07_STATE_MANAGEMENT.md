# 07 — STATE MANAGEMENT ARCHITECTURE

## Purpose
This document defines the clear categorization, decision rules, and library boundaries for managing state across the Maanyag application.

## Scope
Applies to local component state (`useState`), global client UI state (`Zustand`), server/persisted data state (`TanStack React Query`), and application context (`React Context`).

## State Classification & Governance

| State Category | Purpose | Technology / Hook | Example Use Cases |
| :--- | :--- | :--- | :--- |
| **Local Transient UI State** | Single-component ephemeral state | `useState` (Max 3 per component) | Toggle password visibility, open dropdown item |
| **Global Client UI State** | Cross-component non-persisted state | `Zustand` (`src/features/*/store`) | Active auth modal state, filter dropdown selection |
| **Domain Data Cache** | Server/SQLite data caching & sync | `TanStack React Query` | Expense list, analytics summary, receipt items |
| **System Theme & Environment**| App-wide static configuration | `React Context` (`ThemeProvider`) | Light/Dark theme tokens, query provider setup |

## Strict Decision Rules

### When to use `useState`
- Ephemeral UI toggles strictly local to a single presentation component (e.g. accordion expanded state, local input text buffer).
- **Limit**: MAXIMUM 3 `useState` calls per component. If 4 or more states are needed, convert to `useReducer` or move to a feature Zustand store.

### When to use `Zustand`
- Client UI state that spans multiple components or tabs without requiring server caching (e.g. active scanner camera mode, global filter modal state, user session drawer state).
- Store files MUST be located in `src/features/<feature>/store/`.

### When to use `TanStack React Query`
- ALL asynchronous data fetching, local SQLite queries, Supabase sync calls, and cache invalidation.
- Never store API or database records in custom `useState` or `useEffect` hooks manually!

### When to use `React Context`
- Restricted strictly to top-level infrastructure providers (`ThemeProvider`, `QueryProvider`, `GestureHandlerRootView`). Never use Context for frequently changing domain data!

## Allowed
- Invalidating React Query keys (`queryClient.invalidateQueries({ queryKey: ['expenses'] })`) upon successful mutation execution.
- Subscribing to specific Zustand store selectors (`const isAuthOpen = useAuth((s) => s.isAuthModalOpen)`).

## Forbidden
- ❌ **No Manual Sync Hooks**: Never create custom `useEffect` blocks to manually copy React Query data into local `useState`.
- ❌ **No Global Stores for DB Records**: Never create a Zustand store to hold arrays of `Expense` or `Receipt` objects. Use React Query cache!
- ❌ **No Excessive useState**: Components with 5+ `useState` instances are strictly prohibited.

## Code Example: Correct Query State Consumption

### ❌ VIOLATION (Manual Fetching into useState)
```typescript
// BAD: Manual state fetching & useEffect synchronization
export function ExpenseList() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExpenses().then((data) => {
      setExpenses(data);
      setLoading(false);
    });
  }, []);

  return <View>...</View>;
}
```

### ✅ CORRECT (React Query Orchestration)
```typescript
// GOOD: Utilizing React Query application hook
export function ExpenseList() {
  const { expenses, isLoading } = useExpensesQuery();

  if (isLoading) return <LoadingSpinner />;
  return <FlatList data={expenses} renderItem={...} />;
}
```

## Best Practices
- Define explicit `queryKey` arrays using constant arrays (e.g. `['expenses', userId, timeframe]`).
- Use optimistic updates in React Query mutations to provide instant 60fps UI response.

## Common Mistakes
- Storing form input values in global Zustand stores instead of React Hook Form or local input state.
- Storing fetched SQL row arrays in Zustand.

## Enterprise Recommendations
Maintain strict separation between server/cache state (React Query) and transient client state (Zustand). Never duplicate state across both stores.
