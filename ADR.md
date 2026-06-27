# Architectural Decision Record

## State Management
**Zustand** – chosen for simplicity, persistence middleware, and selective subscriptions to avoid re‑renders.

## Charting Library
**Recharts** – declarative React components, supports all required chart types (bar, line, scatter, treemap). Treemap works with flattened data.

## Data Fetching
**React Query** – handles caching, concurrency, retries, and stale‑while‑revalidate out‑of‑the‑box.

## Registry Pattern
Widget components are registered by type. Adding a new chart type only requires creating the component and registering it – no changes to layout or state management.

## Data Drift Handling (Production)
- Schema validation using Zod on both backend and frontend.
- If incoming data fails validation, show a fallback UI and log error to monitoring.
- Include a `version` field in API responses to support backward‑compatible migrations.