# ADR-001 — Scanner Architecture

**Date:** 2026-08-03  
**Status:** ACCEPTED  
**Deciders:** Principal Software Architect  
**Category:** Architecture

---

## Context

Maanyag requires a receipt scanning pipeline that is offline-first, extensible, and compatible with the existing Clean Architecture and Vertical Slice organization. Multiple architectural approaches were evaluated.

## Decision Drivers

- Must work completely offline (no network required to scan and save).
- Must not duplicate existing repository, use case, or service logic.
- Must be testable at each individual layer.
- Must allow swapping OCR engines and AI providers without rewriting business logic.
- Must conform to existing dependency direction: Presentation → Application → Domain → Infrastructure.

## Options Considered

### Option A: Monolithic ScannerService
A single class handling capture, OCR, parsing, PDF, saving, and sync.

**Pros:** Simple, fewer files.  
**Cons:** Violates SRP. Cannot test individual steps. Cannot swap components.

### Option B: Micro-Services with Event Bus
Each pipeline step emits domain events to a central bus. Steps are subscribers.

**Pros:** Fully decoupled.  
**Cons:** Massive overengineering for this scale. Introduces a new architectural pattern not present in the codebase.

### Option C: Orchestrated Pipeline Service with Constructor Injection ✅ CHOSEN
`ReceiptProcessingPipeline` orchestrates domain services. Each step is independently injectable and testable. Existing repositories, use cases, and infrastructure are reused.

**Pros:**  
- Each step (OCR, AI, PDF, sync) is independently testable.  
- New OCR engines or AI providers are added by implementing an interface.  
- No new architectural patterns introduced.  
- Existing `ConfirmAndSaveReceiptUseCase` is extended, not replaced.

**Cons:**  
- Pipeline must be instantiated with dependencies — slightly more verbose than static singletons.

## Decision

Option C is the chosen architecture. The pipeline is an **application service** (not a domain service, not a repository). It orchestrates infrastructure adapters and delegates persistence to the existing use case layer.

## Consequences

- `ReceiptProcessingPipeline` accepts `IOCREngine` via constructor injection.
- All new adapters (OCR engines, AI providers, cloud storage) implement existing interfaces.
- `ConfirmAndSaveReceiptUseCase` is extended to include `pdfPath` and transaction safety.
- `ProcessScanPresetUseCase` is retained as a development utility, not a production flow.
- Review modal remains a pure presentation component — zero business logic.
