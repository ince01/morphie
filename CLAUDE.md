# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Morphie is an AI-powered avatar and emoji generation app. Users can create personalized avatars, custom emojis, profile pictures, and banners from text descriptions or uploaded photos, with export optimization for various social platforms.

## Tech Stack

- **Frontend**: TanStack Start (React + TanStack Router + Vite)
- **Backend**: Express.js (RESTful API)
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Better Auth
- **AI**: Replicate API (Flux, InstantID models)
- **Storage**: S3-compatible (Cloudflare R2)
- **Styling**: Tailwind CSS + shadcn/ui components

## Project Structure

```
morphie/
├── apps/
│   ├── web/          # TanStack Start frontend (port 3000)
│   └── server/       # Express.js backend (port 4000)
├── packages/
│   ├── db/           # Drizzle schema & database utilities
│   └── shared/       # Shared types, platform configs, styles
```

## Development Commands

```bash
# Install dependencies
pnpm install

# Run all dev servers (frontend + backend)
pnpm dev

# Run individual services
pnpm dev:web      # Frontend only (localhost:3000)
pnpm dev:server   # Backend only (localhost:4000)

# Database
pnpm db:generate  # Generate migrations from schema changes
pnpm db:migrate   # Run migrations
pnpm db:push      # Push schema directly (dev only)
pnpm db:studio    # Open Drizzle Studio

# Type checking
pnpm typecheck
```

## Environment Setup

Copy `.env.example` to `.env` and configure:

- `DATABASE_URL` - PostgreSQL connection string
- `BETTER_AUTH_SECRET` - Auth secret (min 32 chars)
- `REPLICATE_API_TOKEN` - For AI generation
- S3 credentials for image storage

## API Structure

Backend follows RESTful conventions at `/api/v1`:

- `POST /api/v1/auth/*` - Better Auth endpoints
- `GET/POST/PATCH/DELETE /api/v1/creations` - CRUD for generated images
- `GET/POST/PATCH/DELETE /api/v1/collections` - User collections
- `POST /api/v1/exports` - Platform-specific exports
- `GET /api/v1/styles` - Available generation styles
- `GET /api/v1/platforms` - Social platform presets

## Key Files

- `packages/db/src/schema.ts` - Database schema
- `packages/shared/src/platforms.ts` - Social platform dimension configs
- `packages/shared/src/styles.ts` - AI style presets and prompts
- `packages/shared/src/types.ts` - Shared TypeScript types & Zod schemas
- `apps/server/src/services/replicate.ts` - AI generation service
- `apps/web/src/lib/auth-client.ts` - Frontend auth client

## Architecture Notes

- Frontend uses file-based routing in `apps/web/src/routes/`
- Backend follows controller → service pattern
- All API responses use consistent envelope: `{ success, data, meta?, error? }`
- Cursor-based pagination for list endpoints
- Image exports are processed async with status polling
