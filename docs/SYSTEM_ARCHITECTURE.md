# SYSTEM ARCHITECTURE: Maanyag

## Overview
Maanyag is built on an **Offline-First, Clean, Feature-Driven Architecture** designed for high maintainability, testability, and resilience. 

## Architectural Layers & Dependency Inversion

```
+-------------------------------------------------------------------------------+
|                            APP / PRESENTATION LAYER                           |
|                       (Expo Router, React Native Screens)                     |
+---------------------------------------+---------------------------------------+
                                        |
+---------------------------------------v---------------------------------------+
|                                FEATURE LAYER                                  |
|  - UI Components                      - Presentation Hooks (Zustand)           |
|  - Queries (TanStack Query)           - Use Cases & Handlers                  |
|  - Domain Entities                    - Repository Interfaces                 |
+-------------------+-------------------+-------------------+-------------------+
                    |                   |                   |
+-------------------v---+   +-----------v-----------+   +---v-------------------+
|      CORE LAYER       |   | INFRASTRUCTURE LAYER  |   |     SHARED LAYER      |
| - Sync State Machine  |   | - SQLite Implementation|   | - UI Design Primitives|
| - Error Hierarchy     |   | - Supabase Client     |   | - Design Tokens       |
| - Permissions Manager |   | - ML Kit OCR Engine   |   | - React Contexts      |
| - Analytics / Logger  |   | - Pluggable AI Client |   | - Utility Helpers     |
+-----------------------+   +-----------------------+   +-----------------------+
```

### Layer Responsibilities & Rules
1. **App Layer (`src/app`)**: Route definitions, layouts, and screen mounts only. No direct database access or heavy business logic.
2. **Feature Layer (`src/features/*`)**: Independent, self-contained business domains (`expenses`, `receipts`, `scanner`, `auth`, `reminders`, `dashboard`, `settings`). Each feature owns its screens, components, queries, use cases, domain entities, and repository interfaces.
3. **Core Layer (`src/core/*`)**: Application-wide system services (sync engine, permissions, logger, notifications, analytics, error classes).
4. **Infrastructure Layer (`src/infrastructure/*`)**: Concrete technical implementations (Expo SQLite, Supabase API, ML Kit OCR, Pluggable AI implementations).
5. **Shared Layer (`src/shared/*`)**: Primitive UI components, theme design tokens, global providers, and agnostic formatting utilities.

---

## Data & Logic Flow

```
[ UI Component / Screen ]
          │
          ▼
[ TanStack Query / React Hook ]
          │
          ▼
[ Use Case / Domain Command ]
          │
          ▼
[ Repository Interface Contract ]
          │
      ┌───┴────────────────────────┐
      ▼                            ▼
[ Local Source: SQLite ]  [ Remote Source: Supabase ]
      │                            │
      └──────────────┬─────────────┘
                     ▼
             [ Sync Machine ]
```

---

## Key Design Patterns

### 1. Repository Pattern with Dual Data Sources
Data repositories implement interface contracts. Reading prioritized from **Expo SQLite** (0ms latency). Mutations hit SQLite immediately and enqueue a sync task to **Supabase**.

### 2. Pluggable AI Provider Interface
AI interactions are abstracted via `AIProvider`:
```typescript
export interface AIProvider {
  extractReceiptData(ocrText: string): Promise<ParsedReceiptDTO>;
}
```
Concrete adapters (`GeminiAIProvider`, `ClaudeAIProvider`, `OpenRouterAIProvider`) implement this interface.

### 3. Layout-Reconstructing OCR Pipeline
```
Camera Photo -> Image Optimizer (Deskew/Contrast) -> ML Kit Text Blocks -> Layout Reconstructor -> Rule Engine Regex -> SHA256 Fingerprint Check -> Pluggable AI Fallback -> Review Screen -> Save
```

### 4. Anonymous Guest to Authenticated Sync
Users can run the app with 100% functionality without signing in. Upon account registration, local SQLite records associated with the guest session are mapped to the new Supabase `user_id` and queued for cloud backup.
