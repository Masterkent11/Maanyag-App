# 20 — DESIGN SYSTEM SPECIFICATION & PRIMITIVES

## Purpose
This document specifies the core Design System, shared visual primitives, component prop standards, and UI layout conventions for the Maanyag application.

## Scope
Applies to all shared UI primitives in `src/shared/ui/` and visual styling implementations across all feature views.

## Central Design Tokens Integration
The Design System strictly consumes centralized design tokens defined in `src/shared/theme/`:
- **Colors**: `colors.ts` (Brand Palette, Backgrounds, Expense Categories, Statuses)
- **Spacing**: `spacing.ts` (xs, sm, md, lg, xl, xxl)
- **Typography**: `typography.ts` (sizes, weights, line heights)
- **Radius**: `radius.ts` (xs, sm, md, lg, xl, full)
- **Shadows & Elevation**: `shadows.ts` & `elevation.ts`
- **Opacity & Motion**: `opacity.ts` & `motion.ts`

## Shared UI Primitives Catalog (`src/shared/ui/`)

### 1. `Button.tsx`
- **Variants**: `primary`, `secondary`, `accent`, `outline`, `ghost`, `danger`, `google`, `apple`.
- **Props**: `label`, `onPress`, `variant`, `icon`, `isLoading`, `disabled`, `style`.
- **Standard**: Height 48px, minimum touch target 44px, rounded corners (`radius.xl`).

### 2. `Card.tsx`
- **Variants**: `default`, `elevated`.
- **Props**: `children`, `style`, `elevated`.
- **Standard**: Card radius 16px (`radius.lg`), padding 16px (`spacing.md`), subtle border.

### 3. `Input.tsx`
- **Props**: `label`, `error`, `leftIcon`, `rightIcon`, `isPassword`, `containerStyle`.
- **Standard**: Height 48px, radius 12px (`radius.lg`), theme-aware background & border.

### 4. `CurrencyText.tsx`
- **Props**: `amount`, `currencySymbol`, `style`.
- **Standard**: Renders Philippine Peso symbol (`₱`) with standard locale formatting (`₱1,250.00`).

### 5. `SyncStatusBadge.tsx`
- **Props**: `status` (`'synced' | 'pending' | 'error'`).
- **Standard**: Displays current offline/cloud synchronization indicator.

## Mandatory Rules for UI Components
1. **Zero Hardcoded Values**: All paddings, margins, font sizes, colors, and border radii MUST consume theme tokens via `useAppTheme()` or `src/shared/theme/`.
2. **Accessible Touch Targets**: All interactive elements (buttons, icons, chips) MUST satisfy a minimum touch target area of $44 \times 44$ density-independent pixels.
3. **No Inline Magic Numbers**: Inline style objects containing raw numbers (e.g. `style={{ margin: 17, fontSize: 13 }}`) are STRICTLY FORBIDDEN.

## Code Example: Standard Shared Primitive

```typescript
// src/shared/ui/Card.tsx
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import { border } from '../theme/border';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, style, elevated = true }) => {
  const { themeColors, shadows } = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: themeColors.card,
          borderColor: themeColors.border,
        },
        elevated && shadows.sm,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: border.thin,
    marginVertical: spacing.xs,
  },
});
```

## Best Practices
- Build components to support responsive screen sizes seamlessly across mobile and tablet dimensions.
- Use smooth micro-animations for state changes to give the application a modern, state-of-the-art fintech feel.

## Common Mistakes
- Hardcoding `#FFFFFF` background colors in card stylesheets instead of using `themeColors.card`.
- Re-creating button component logic inside individual feature files.

## Enterprise Recommendations
Ensure absolute visual consistency across all feature screens. A card or button rendered in Expenses must have identical typography, elevation, and touch feedback as a card or button rendered in Vault or Reminders.
