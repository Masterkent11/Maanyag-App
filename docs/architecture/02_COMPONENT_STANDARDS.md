# 02 — COMPONENT STANDARDS & PRESENTATION RULES

## Purpose
This document defines presentation component guidelines, strict line limits, nesting limits, and prohibited operations for React Native components.

---

## 1. Metric Limits for Components
- **Maximum File Length**: **150 Lines**.
- **Maximum Props Groups**: **3 Props Groups** (e.g. `DataProps`, `StateProps`, `CallbackProps`).
- **Maximum Nesting Levels**: **2 Nesting Levels** inside JSX render body.

---

## 2. STRICTLY FORBIDDEN Inside Components
Components are Presentation ONLY. They MUST NEVER contain:
- ❌ Business calculations (financial totals, averages, growth rates).
- ❌ Array filtering (`array.filter()`).
- ❌ Array reductions (`array.reduce()`).
- ❌ Business-related array mapping (`array.map()` for calculation/filtering).
- ❌ `useEffect` data fetching or data synchronization blocks.
- ❌ Direct repository imports (`IExpenseRepository`, `SQLiteExpenseRepository`).
- ❌ Direct database imports (`expo-sqlite`, `@supabase/supabase-js`, `async-storage`).
- ❌ Async I/O operations, OCR parsing, Cloudinary uploads, or Gemini API calls.
- ❌ Business logic of any kind.

---

## 3. STRICTLY ALLOWED Inside Components
Components MUST ONLY contain:
- ✅ Design System Primitives (`View`, `Text`, `Card`, `Button`, `Input`, `Badge`).
- ✅ Display formatting using pure UI formatters (`CurrencyText.tsx`, date display labels).
- ✅ Visual rendering of passed props.
- ✅ Theme token consumption via `useAppTheme()`.
- ✅ Native UI thread animations (Reanimated `useSharedValue`, `useAnimatedStyle`).
- ✅ Touch event delegation to callback props (`onPress`, `onChangeText`).

---

## 4. Standard Component Structure

```typescript
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { Card } from '../../../shared/ui/Card';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { expenseStyles as styles } from '../styles/expense.styles';

interface ExpenseCardProps {
  title: string;
  amount: number;
  category: string;
  dateLabel: string;
  onPressCard?: () => void;
}

export const ExpenseCard: React.FC<ExpenseCardProps> = ({
  title,
  amount,
  category,
  dateLabel,
  onPressCard,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <TouchableOpacity onPress={onPressCard} activeOpacity={0.85}>
      <Card elevated style={{ backgroundColor: themeColors.card, borderColor: themeColors.border }}>
        <View style={styles.cardHeader}>
          <Text style={[styles.title, { color: themeColors.text }]}>{title}</Text>
          <CurrencyText amount={amount} style={[styles.amount, { color: themeColors.primary }]} />
        </View>
        <View style={styles.cardFooter}>
          <Text style={[styles.category, { color: themeColors.subtext }]}>{category}</Text>
          <Text style={[styles.date, { color: themeColors.subtext }]}>{dateLabel}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
};
```
