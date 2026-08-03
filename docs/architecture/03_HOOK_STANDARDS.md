# 03 — HOOK STANDARDS & STATE ORCHESTRATION

## Purpose
This document defines when custom hooks and `useState` are allowed, setting explicit boundaries between UI orchestration and domain execution.

---

## 1. When `useState` IS Allowed
`useState` is strictly restricted to **ephemeral presentation UI state**:
- ✅ Modal visibility (`isModalOpen`, `setIsModalOpen`)
- ✅ Dropdown expanded toggle (`isDropdownOpen`)
- ✅ Tooltip visibility (`isTooltipVisible`)
- ✅ Active selected index / tab (`activeTab`, `selectedIndex`)
- ✅ Accordion toggle (`isExpanded`)
- ✅ Search bar raw input text buffer (`searchQuery`)
- ✅ Animation toggle state (`isAnimating`)
- ✅ Scroll offset position (`scrollTop`)

---

## 2. When `useState` IS NOT Allowed
`useState` MUST NEVER be used for:
- ❌ Calculating expenses, totals, averages, or percentages.
- ❌ Array filtering, sorting, or grouping.
- ❌ Analytics metrics or dashboard KPI summaries.
- ❌ Billing, financial calculations, or cashflow tracking.
- ❌ Business logic of any kind.
- ❌ Receipt parsing, OCR extraction data, or AI payloads.
- ❌ Cloud API responses or direct database SQL row arrays.
- ❌ Sync queue items or network status events.

**WHERE THESE BELONG**:
- Data caching $\rightarrow$ `TanStack React Query`
- Complex business workflow $\rightarrow$ `UseCase`
- Financial math & aggregation $\rightarrow$ `Domain Service`
- Storage & persistence $\rightarrow$ `Repository`

---

## 3. Metric Limits for Custom Hooks
- **Maximum File Length**: **120 Lines**.
- If a hook exceeds 120 lines, split it into smaller focused hooks (e.g. separate query hook from mutation hook).
