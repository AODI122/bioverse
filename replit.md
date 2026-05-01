# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod v3, `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

- `pnpm --filter @workspace/scripts run seed` — seed the database with topics and quiz questions

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## BioVerse Application

An interactive biology learning platform at `/`.

### Zones (7 total)
- `/zone/cell` — Cellular structure, clickable organelles
- `/zone/dna` — DNA double helix, mutation simulator
- `/zone/body` — Human body systems (circulatory, nervous, respiratory)
- `/zone/ecosystem` — Day/night ecosystem toggle
- `/zone/evolution` — Timeline of evolutionary eras
- `/zone/microbiology` — Bacteria, viruses, fungi
- `/zone/botany` — Plant anatomy, photosynthesis

### Features per Zone
- Clickable interactive diagram
- Key Facts collapsible panel
- "Take Quiz" button (top-right)

### Quiz System
- Routes: `/quiz/:topicId` (slug-based, e.g. `/quiz/cell`)
- 5 multiple-choice questions per topic
- Explanation shown after each answer
- Score display with grade and percentage
- localStorage save + backend save (`/api/quiz/scores`)

### API (`/api`)
- `GET /api/topics` — list all topics
- `GET /api/topics/:id` — single topic
- `GET /api/quiz/:topicId` — quiz questions (accepts slug or numeric id)
- `POST /api/quiz/scores` — save a score
- `GET /api/quiz/scores/:topicId` — get top scores

### Notes
- Zod imports must use `"zod"` (not `"zod/v4"`) in api-server routes
- Dark mode is default; light mode via `.light` class on `<html>`
