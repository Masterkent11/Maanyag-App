# 08 — THEME SYSTEM & DESIGN TOKEN SPECIFICATION

## Purpose
This document specifies the strict rule against hardcoding visual values and governs theme token consumption from `src/shared/theme/`.

---

## 1. Zero Hardcoded Hex Colors Rule
Hex color strings like `#FFFFFF`, `#000000`, `#222222`, `#efefef`, `#321E48`, or `#FF8A65` MUST NEVER be written inside component files or stylesheets.

Everything MUST consume dynamic theme tokens derived from:
```typescript
const { themeColors, isDark } = useAppTheme();
```

---

## 2. Centralized Theme Token Registry (`src/shared/theme/`)
All visual styling parameters are centralized in dedicated token files:
- **Colors**: `colors.ts` (Brand Palette, Backgrounds, Dark Palette, Category Colors, Statuses)
- **Spacing**: `spacing.ts` (xxs: 2, xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48)
- **Radius**: `radius.ts` (xs: 4, sm: 8, md: 12, lg: 16, xl: 24, full: 9999)
- **Typography**: `typography.ts` (sizes, font weights, line heights)
- **Motion**: `motion.ts` (durations: fast: 150ms, normal: 250ms, slow: 400ms)
- **Shadows & Elevation**: `shadows.ts` & `elevation.ts`
