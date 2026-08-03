# 07 — UI STANDARDS & DESIGN SYSTEM PRIMITIVES

## Purpose
This document defines shared UI primitive consumption rules to prevent raw un-styled React Native components from scattering across feature screens.

---

## 1. Design System Primitives Only
Every feature screen component MUST utilize shared primitives from `src/shared/ui/`:
- `Button`: Primary, Secondary, Accent, Outline, Ghost, Danger, Google, Apple.
- `Card`: Default, Elevated cards.
- `Input`: Text inputs with error states and icons.
- `Badge`: Category and sync status pills.
- `CurrencyText`: Formatted currency text display (`₱1,250.00`).
- `SearchBar`: Filter search inputs.
- `EmptyState`: Zero-state visual graphics.
- `CategoryIcon`: Category vector icons.

---

## 2. Prohibition of Raw Un-styled Layouts
- ❌ **No Raw Styling Everywhere**: Writing ad-hoc custom buttons or card containers inside feature files is STRICTLY FORBIDDEN. Always use `Card` and `Button` from `src/shared/ui/`.
- ❌ **No Raw Hex Backgrounds**: Custom container views must consume dynamic `themeColors.card` or `themeColors.background`.
