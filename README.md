# Arctic Time Tracker

A full-stack time tracking web application built with Next.js, TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Server State | TanStack Query |
| Client State | Zustand |
| Validation | Zod |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Dates | date-fns |
| Icons | lucide-react |
| Testing | Vitest |

## Features

- **Global Timer Bar** -- Always-visible sticky bar with live HH:MM:SS counter, task name, project badge, and Stop button. Persists across refresh.
- **Today Page** -- Start/stop timer, task autocomplete, project selection, inline editing, delete with confirmation, grouped project summaries.
- **Projects Page** -- Full CRUD with color picker. Deleting a project unlinks entries.
- **Reports Page** -- Day/week/month views, project breakdown with progress bars, CSV export.

## Setup

```bash
pnpm install
cp .env.example .env   # Edit with your DATABASE_URL
pnpm db:push            # Push schema to database
pnpm dev                # Start dev server at http://localhost:3000
```

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (pooled) |
| `DIRECT_URL` | Direct PostgreSQL connection (for migrations) |

## Deployment (Vercel + Supabase)

1. Create a Supabase project
2. Deploy to Vercel, add `DATABASE_URL` and `DIRECT_URL` env vars
3. Run `DATABASE_URL="..." npx prisma migrate deploy`

## Timer Persistence

Running entries are stored in DB with `endTime=null`. On refresh, `GET /api/time-entries/active` restores timer state. Elapsed time is computed from `startTime` (no drift).

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create project |
| PUT | `/api/projects/[id]` | Update project |
| DELETE | `/api/projects/[id]` | Delete project |
| GET | `/api/time-entries?date=...` | List entries |
| POST | `/api/time-entries/start` | Start timer |
| POST | `/api/time-entries/stop` | Stop timer |
| GET | `/api/time-entries/active` | Get running entry |
| PUT | `/api/time-entries/[id]` | Update entry |
| DELETE | `/api/time-entries/[id]` | Delete entry |
| GET | `/api/task-names?q=...` | Task suggestions |
| GET | `/api/reports?mode=...&date=...` | Report data |
| GET | `/api/reports/csv?mode=...&date=...` | CSV download |

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm test` | Run unit tests |
| `pnpm db:migrate` | Run migrations |
| `pnpm db:push` | Push schema |
