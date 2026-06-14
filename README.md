# LearnOS — Student Dashboard

A dark-mode learning dashboard built with Next.js 15, Supabase, Framer Motion, and Tailwind CSS.

## Stack

- **Next.js 15** (App Router)
- **Supabase** — PostgreSQL via `@supabase/supabase-js`
- **Framer Motion** — all animations
- **Tailwind CSS** — styling
- **Lucide React** — icons
- **TypeScript** throughout

## Architecture decisions

### Server / Client split

`app/page.tsx` is a pure Server Component. It fetches the `courses` table from Supabase on the server, so zero client-side fetch waterfalls. The data arrives with the initial HTML.

All interactive pieces (`Sidebar`, `BentoGrid`, `CourseTile`, etc.) are Client Components because they need Framer Motion hooks and `useState`. They receive data as props from the server.

### Animation approach

Every animation touches only `transform` and `opacity` — properties that run on the compositor thread and never cause layout shifts. Spring physics (`stiffness: 300, damping: 20`) is used for hover states to give a non-linear, physical feel instead of a CSS ease curve. The sidebar active pill uses `layoutId` so it slides between items rather than fading.

### Responsive layout

- **Desktop (>1024px):** collapsible sidebar + 3-col bento grid
- **Tablet (768–1024px):** sidebar icon-only mode + 2-col grid
- **Mobile (<768px):** sidebar becomes a fixed bottom nav bar, grid becomes single column

### Data freshness

`export const revalidate = 60` on the page — Next.js ISR keeps data fresh every 60 seconds without a full rebuild.

## Local setup

```bash
git clone <repo-url>
cd learning-dashboard
cp .env.example .env.local   # fill in your Supabase credentials
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase setup

Run this in your Supabase SQL editor:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null,
  created_at timestamp with time zone default now()
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Layers'),
  ('System Design Fundamentals', 42, 'Network'),
  ('TypeScript Deep Dive', 88, 'Code2'),
  ('PostgreSQL Mastery', 31, 'Database');
```

## Environment variables

See `.env.example`.

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
