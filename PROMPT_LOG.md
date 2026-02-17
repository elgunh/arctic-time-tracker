# Prompt Log

## 1. Initial Scaffolding
**Date:** 2026-02-17  
**Prompt:** Scaffold Next.js 15 + Tailwind + TypeScript + Prisma + TanStack Query + Zustand project  
**Changes:** package.json, tsconfig, tailwind config, postcss, eslint config, .env, providers

## 2. Database Schema
**Date:** 2026-02-17  
**Prompt:** Create Prisma schema with Project and TimeEntry models  
**Changes:** prisma/schema.prisma, lib/db/prisma.ts singleton

## 3. Data Layer
**Date:** 2026-02-17  
**Prompt:** Implement repositories and services with Zod validation  
**Changes:** 4 repositories, 3 services, 2 validation schemas, 3 utility modules

## 4. API Routes
**Date:** 2026-02-17  
**Prompt:** Create Next.js App Router API endpoints  
**Changes:** 10 route.ts files for projects, time-entries, task-names, reports

## 5. Frontend State
**Date:** 2026-02-17  
**Prompt:** Create API client, Zustand timer store, TanStack Query hooks  
**Changes:** fetcher.ts, timerStore.ts, 8 hook files

## 6. UI Components
**Date:** 2026-02-17  
**Prompt:** Build all UI components and pages  
**Changes:** 13 components, 3 pages, layout with TimerBar + Navigation

## 7. Reports + CSV
**Date:** 2026-02-17  
**Prompt:** Implement reports with day/week/month and CSV export  
**Changes:** reportService.ts, reports API routes, ReportSummary, ReportTable, PeriodPicker

## 8. Testing + Docs
**Date:** 2026-02-17  
**Prompt:** Add unit tests and documentation  
**Changes:** vitest.config.ts, 2 test files (10 tests), README.md, PROMPT_LOG.md
