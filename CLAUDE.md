# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
npm run start    # Start production server (run build first)
```

## Architecture

**Stack:** Next.js 14 App Router + React 18 + TypeScript + Tailwind CSS. No backend — all data persists in `localStorage`.

**Entry point:** `src/app/page.tsx` (client component) — manages active tab state and renders `Navbar` + `Dashboard`.

**State:** Single custom hook `src/hooks/useExpenses.ts` owns all expense state. It:
- Hydrates from and syncs to localStorage (`expense-tracker-expenses` key)
- Derives filtered views, category totals, and monthly trends from raw expense array
- Exposes `addExpense`, `updateExpense`, `deleteExpense`, `setFilters`

**Component tree:**
```
page.tsx
├── Navbar           — sticky header with tab nav (Dashboard / Expenses)
└── Dashboard        — switches between two views:
    ├── SummaryCards — 4 KPI cards (total, this month, avg, top category)
    ├── SpendingChart — category breakdown + 6-month trend (pure CSS, no chart lib)
    ├── ExpenseList  — table (desktop) / card (mobile) with inline edit/delete
    ├── FilterBar    — search + category dropdown + date range
    ├── ExpenseForm  — create/edit form (reused for both via `initialData` prop)
    └── Modal        — reusable dialog wrapper (Esc / overlay click to close)
```

**Types:** `src/types/index.ts` — `Expense`, `ExpenseFilters`, `CategoryTotal`, `MonthlyTotal`. Categories are a fixed union: `Food | Transportation | Entertainment | Shopping | Bills | Other`.

**Utilities:**
- `src/utils/storage.ts` — localStorage read/write with SSR guard
- `src/utils/export.ts` — CSV download (`expenses-YYYY-MM-DD.csv`)
- `src/utils/formatters.ts` — currency (Intl), date formatting, ID generation

**Path alias:** `@/*` resolves to `./src/*`.
