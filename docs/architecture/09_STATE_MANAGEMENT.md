# 09 — STATE MANAGEMENT GOVERNANCE

## Purpose
This document governs state classification across `TanStack React Query`, `Zustand`, `React Hook Form`, `useState`, and `React Context`.

---

## 1. State Classification Matrix

| Technology | Responsibility | Allowed Usage | Forbidden Usage |
| :--- | :--- | :--- | :--- |
| **TanStack React Query** | Domain & Server Cache | All SQLite queries, Supabase sync, async data fetching | Storing local modal toggles or form inputs |
| **Zustand** | Global Client UI State | Cross-screen non-persisted state (active modal, camera mode) | Holding arrays of database records |
| **React Hook Form** | Form Input Buffer | Form field validation, input changes | Performing financial calculations |
| **useState** | Single Component UI | Ephemeral toggles (modals, tooltips, tab index) | Storing database arrays, analytics metrics |
| **React Context** | System Infrastructure | `ThemeProvider`, `QueryProvider` | Storing domain entity state arrays |
