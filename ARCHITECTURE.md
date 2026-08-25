# Architecture

This document is the source of truth for how code is organized in
this project. Comments in key files point back here — if a comment
and this file disagree, this file wins.

## 1. Layering

```
Presentation (app/)
  -> Feature Components (components/features/*, components/ui/*)
    -> Application Hooks (hooks/)
      -> Data Access (lib/api, lib/socket, services/)
        -> State (stores/ + TanStack Query cache)
          -> Domain (types/, schemas/)
```

Each layer only talks to the layer directly below it. Components
never import `axios` or the socket client directly — always through
a hook, which calls a service.

## 2. Where logic lives

All business/data logic — TanStack Query calls, socket subscriptions,
Zustand reads/writes, derived state — lives in `hooks/`.

`components/features/*` and `components/ui/*` stay focused purely on
rendering: they receive data and callbacks as props and render
markup, nothing more. If a component needs business logic, that
logic belongs in a hook, not written inline in the component.

## 3. State ownership split

- **TanStack Query** owns anything that originated from the server
  (e.g. alert details, messages, participants, join results).
- **Zustand** owns only local/device state that is never fetched
  (e.g. camera recording state, permission status, active modals,
  socket connection status).

Real-time socket events update the TanStack Query cache directly
(`queryClient.setQueryData(...)`), never a parallel Zustand store —
that would create two sources of truth for the same data.

## 4. Data flow — typical read

```
component -> hook -> TanStack Query -> service -> axios instance -> backend
```

## 5. Data flow — typical write/mutation

```
component -> hook -> TanStack Query mutation -> service -> axios instance
  -> backend -> (on success) invalidate/update relevant query cache
```

## 6. Who calls what

- `services/` is the **only** layer allowed to call axios
  (`lib/api/client.ts`) or the socket client (`lib/socket/`).
- `hooks/` is the **only** layer allowed to call `services/` and
  `stores/` together.

## 7. Environment variables

`config/env.ts` parses `process.env` through zod exactly once, at
import time. Nothing else in the codebase reads `process.env.X`
directly — import `env` from `config/env.ts` instead.

## 8. Checklist — adding a new feature

1. Add types (`types/`)
2. Add a schema, if input validation is needed (`schemas/`)
3. Add a service function (`services/`)
4. Add a hook wrapping it in TanStack Query and/or Zustand as
   appropriate (`hooks/`)
5. Add presentational component(s) (`components/features/<feature>/`)
6. Wire it into a route (`app/`)

## Locale detection

- `proxy.ts` (project root) — **not** `middleware.ts`, which is
  deprecated as of Next.js 16 — handles locale detection and
  redirect only. No auth, DB, or other application logic belongs
  here; that belongs in the Data Access layer or Route Handlers.
- The `[locale]` dynamic segment wraps all routes.
- `app/layout.tsx` is a bare root layout (html/body shell only).
  `app/[locale]/layout.tsx` sits below it and wires up
  `NextIntlClientProvider` and `QueryProvider`.
