# 21 — THEME SYSTEM & TOKEN SPECIFICATION

## Purpose
This document specifies the Theme System architecture, dynamic light/dark mode switching, and token centralization rules in `src/shared/theme/` and `src/shared/providers/ThemeProvider.tsx`.

## Scope
Applies to all color tokens, typography scales, spacing tokens, dynamic dynamic theme hooks, and visual styling across the repository.

## Token Architecture Overview

```
src/shared/theme/
├── colors.ts                   # Brand, Background, Dark Palette, Category, Status, & Neutral colors
├── spacing.ts                  # Spacing scale (xxs: 2, xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48)
├── radius.ts                   # Border radius scale (xs: 4, sm: 8, md: 12, lg: 16, xl: 24, full: 9999)
├── typography.ts               # Font sizes, font weights, line heights, & heading presets
├── shadows.ts                  # Drop shadow configurations for iOS & Android elevation
├── elevation.ts                # Android elevation constants
├── border.ts                   # Border width constants (none: 0, thin: 1, medium: 2)
├── opacity.ts                  # Opacity constants (disabled: 0.5, pressed: 0.7)
├── motion.ts                   # Animation duration tokens (fast: 150ms, normal: 250ms, slow: 400ms)
├── gradients.ts                # Brand linear gradient presets
└── zIndex.ts                   # Layer z-index scale (base: 0, card: 10, modal: 100, toast: 1000)
```

## Dynamic Theme Hook Interface (`useAppTheme`)

```typescript
export interface ThemeColors {
  bg: string;
  background: string;
  surface: string;
  card: string;
  elevated: string;
  text: string;
  subtext: string;
  border: string;
  primary: string;
  secondary: string;
  accent: string;
  cta: string;
  premium: string;
}

export interface ThemeContextType {
  mode: 'light' | 'dark' | 'system';
  isDark: boolean;
  themeColors: ThemeColors;
  gradients: typeof gradients;
  shadows: typeof shadows;
  opacity: typeof opacity;
  motion: typeof motion;
  chartColors: typeof colors.chart;
  categoryColors: typeof colors.expenseCategory;
  setMode: (mode: 'light' | 'dark' | 'system') => void;
  toggleTheme: () => void;
}
```

## Theme Consumption Standard in Components

```typescript
// Standard pattern for every component
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';

export function HeaderWidget() {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={{ backgroundColor: themeColors.card, padding: spacing.md }}>
      <Text style={{ color: themeColors.text }}>Dashboard Overview</Text>
      <Text style={{ color: themeColors.subtext }}>{isDark ? 'Dark Mode Active' : 'Light Mode Active'}</Text>
    </View>
  );
}
```

## Mandatory Rules for Theme Usage
1. **Never Hardcode Hex Colors**: Hex strings like `#321E48` or `#FF8A65` MUST NEVER be written directly inside component styling objects. Always reference `themeColors.primary` or `colors.brand.plum`.
2. **Never Hardcode Spacing**: Raw pixel offsets (e.g. `margin: 16`) MUST consume tokens from `spacing` (e.g. `margin: spacing.md`).
3. **Support Dark Mode 100%**: Every visual component MUST render cleanly in both Light and Dark themes.

## Allowed
- Consuming theme tokens via `useAppTheme()` hook.
- Referencing `colors.brand` or `colors.expenseCategory` for domain-specific category styling.

## Forbidden
- ❌ **No Hardcoded Hex Colors**: Writing `color: '#000000'` or `backgroundColor: '#FFF'`.
- ❌ **No Custom Ad-Hoc Theme Providers**: Creating secondary theme context providers in features.

## Best Practices
- Test all screens in both Light and Dark modes to ensure high contrast ratio and readability.
- Maintain accessible text contrast compliant with WCAG AAA guidelines.

## Common Mistakes
- Hardcoding white background styles that blind users when toggling to Dark Mode.
- Importing raw color objects directly instead of using dynamic `themeColors` from `useAppTheme()`.

## Enterprise Recommendations
Centralize all visual tokens strictly in `src/shared/theme/`. This guarantees that global design updates or re-branding can be accomplished in minutes across the entire codebase.
