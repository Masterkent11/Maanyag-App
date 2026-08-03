# 08 — COMPONENT GUIDELINES & PRESENTATION RULES

## Purpose
This document defines the strict presentation-only rules for React Native components in Maanyag, establishing hard component size limits and clean visual architecture.

## Scope
Applies to all screens in `src/app/`, feature UI components in `src/features/*/components/`, and shared UI primitives in `src/shared/ui/`.

## Mandatory Component Rules

### Presentation Only Principle
Components are strictly responsible for rendering visual layout, binding styles, receiving user events, and delegating user intent to callbacks or custom hooks.

### Strictly FORBIDDEN Inside Components
Components MUST NEVER contain:
- ❌ Business logic or calculation algorithms.
- ❌ Data array operations (Filtering, Grouping, Sorting, Aggregation, Statistics calculations).
- ❌ Direct database access (SQLite queries, Supabase client calls).
- ❌ Repository interaction or API network calls.
- ❌ Machine vision, OCR processing, Cloudinary SDK, or Google Gemini AI invocations.
- ❌ PDF generation or file system operations.
- ❌ Complex `useMemo` calculation blocks (All data preparation must occur inside UseCases/Domain Services).
- ❌ Complex `useEffect` lifecycle synchronization blocks.
- ❌ Hardcoded strings, hex colors (`#321E48`), or raw pixel numbers (`padding: 24`).

### Strict Metric Limits
- **Maximum File Length**: 150 Lines. If a component exceeds 150 lines, it MUST be decomposed into smaller sub-components.
- **Maximum `useState` Calls**: 3 per component.
- **Maximum `useEffect` Calls**: 1 per component (strictly for layout lifecycle or animation triggers).

## React Hooks Usage Rules in Components

| React Hook | Allowed Usage | Forbidden Usage |
| :--- | :--- | :--- |
| `useState` | Simple UI toggles (e.g. modal open, tooltip visible) | Storing database records, form arrays, domain calculations |
| `useMemo` | Simple UI view layout calculations (e.g. dynamic container height) | Financial sum calculations, data filtering, domain mapping |
| `useCallback` | Event handlers passed down to expensive memoized children | Wrapping basic inline click handlers unnecessarily |
| `useEffect` | Native animation triggers, third-party UI event subscriptions | Fetching data, updating state from props, sync side-effects |

## Component Anatomy Example

```typescript
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { Card } from '../../../shared/ui/Card';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { analyticsStyles as styles } from '../styles/analytics.styles';

interface SummaryCardProps {
  totalSpent: number;
  label: string;
  onPressDetails?: () => void;
}

export const AnalyticsSummaryCard: React.FC<SummaryCardProps> = ({
  totalSpent,
  label,
  onPressDetails,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <Card elevated style={{ backgroundColor: themeColors.card }}>
      <Text style={[styles.label, { color: themeColors.subtext }]}>{label}</Text>
      <CurrencyText amount={totalSpent} style={[styles.amount, { color: themeColors.text }]} />

      {onPressDetails ? (
        <TouchableOpacity onPress={onPressDetails} activeOpacity={0.7} style={styles.btn}>
          <Text style={[styles.btnText, { color: themeColors.primary }]}>View Details</Text>
        </TouchableOpacity>
      ) : null}
    </Card>
  );
};
```

## Best Practices
- Use functional components exclusively with explicit `React.FC<Props>` or function signatures.
- Extract repeated visual patterns into `src/shared/ui/` primitives.
- Consume design system tokens using `useAppTheme()`.

## Common Mistakes
- Writing `.reduce((acc, curr) => acc + curr.amount, 0)` directly inside a JSX header to calculate total expenditure.
- Initializing a database connection inside a component constructor or hook wrapper.

## Enterprise Recommendations
Treat components as pure visual functions of state ($UI = f(State)$). If a component requires extensive calculation before returning JSX, move the calculation upstream to a Domain Service or UseCase.
