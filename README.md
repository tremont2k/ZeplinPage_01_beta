# SignalStack Phase 1

This repository now contains **phase 1 only** of the news-comparison MVP:

- project scaffold with Next.js 15, TypeScript, Tailwind CSS, and Prisma
- PostgreSQL Prisma schema
- editable source metadata file
- mocked clustered story data
- homepage with static mocked clustered stories

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Set up Prisma and PostgreSQL:

```bash
npm run prisma:generate
npm run prisma:push
npm run db:seed
```

4. Start the app:

```bash
npm run dev
```

## Key files

- `app/page.tsx` – static homepage using mocked clustered stories
- `prisma/schema.prisma` – initial database schema
- `lib/config/sources.ts` – editable source metadata
- `lib/data/mock-story-clusters.ts` – mocked homepage story clusters

## Next recommended build phase

After validating this scaffold, the next step should be:

- add real ingestion and normalization
- persist mock stories/articles into the database
- build the story detail page
- add search and topic filtering backed by data
