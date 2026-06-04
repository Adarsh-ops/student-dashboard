# Nexus: Student Dashboard

A high-fidelity, animated student learning dashboard built for the Frontend Intern Challenge. Features real-time course data from Supabase, hardware-accelerated animations via Framer Motion, and a responsive dark Bento Grid layout.

---

## Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework + Server Components |
| TypeScript | End-to-end type safety |
| Tailwind CSS | Styling |
| Framer Motion 11 | Animations (spring physics, layoutId, stagger) |
| Lucide React | Icon system (dynamic rendering from DB) |
| Supabase JS v2 | PostgreSQL database client (server-side) |
| Syne + DM Sans | Google Fonts via `next/font` |

---

## Getting Started

```bash
git clone https://github.com/your-username/student-dashboard
cd student-dashboard
npm install
cp .env.example .env.local
# → fill in Supabase credentials (see Database Setup below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Database Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. In the Supabase dashboard go to **SQL Editor → New query**
3. Paste and run the contents of `supabase/seed.sql`
4. Go to **Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Paste both into `.env.local`

> The seed SQL also enables Row Level Security with a public read-only policy, so the anon key can only SELECT data , never mutate it.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Project URL from Supabase settings |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Public anon key (safe; guarded by RLS) |

**Never commit `.env.local`** , it is already in `.gitignore` by default with `create-next-app`.

---

## Architecture

### Server / Client Component Split

Data fetching and UI animation are completely decoupled:

```
app/page.tsx                  ← Server Component (no "use client")
├── <Sidebar />               ← Client (useState, useEffect, layoutId)
├── <main>
│   └── <Suspense fallback={<SkeletonGrid />}>
│       └── CourseDashboard() ← async Server Component → calls Supabase
│           └── <BentoGrid courses={...} />  ← Client (Framer Motion)
│               ├── <HeroTile />
│               ├── <ActivityTile />
│               └── <CourseTile course={c} />  ×N
└── <BottomNav />             ← Client (mobile nav, layoutId)
```

**Why this split?**  
Supabase credentials and the database query run on the server , the anon key is never sent to the browser inside a JS bundle. The client receives a plain serialised `Course[]` array as a prop and owns all animation logic.

### Two Suspense Layers

| Layer | File | What it shows |
|-------|------|---------------|
| Route-level | `app/loading.tsx` | Shown while Next.js streams the initial HTML |
| Inline | `<Suspense>` in `page.tsx` | Shown while `CourseDashboard` awaits Supabase |

Both display the same `<SkeletonGrid />` shimmer UI. Skeletons use a CSS `background-position` animation (GPU-composited) rather than `opacity` toggling.

### Zero Layout Shifts

Every animation operates on `transform` or `opacity` only:

| Element | How |
|---------|-----|
| Tile entrance | `y: 20 → 0` + `opacity: 0 → 1` (Framer Motion variants) |
| Hover elevation | `scale(1.025)` , no width/height change |
| Progress bar | `scaleX(0 → progress/100)` with `transformOrigin: left` |
| Sidebar width | Framer Motion `animate={{ width }}` → browser resolves via `transform` |
| Border glow | `box-shadow` inset (compositor layer, zero repaint) |

### Spring Physics

`type: "spring"` used throughout for natural, non-linear motion:

- **Tile stagger**: `stiffness: 280, damping: 24`
- **Card hover**: `stiffness: 300, damping: 20`
- **Sidebar collapse**: `stiffness: 280, damping: 30`
- **Sidebar nav highlight** (`layoutId: "nav-active-bg"`): `stiffness: 400, damping: 30`
- **Mobile bottom nav** (`layoutId: "bottom-nav-active"`): `stiffness: 400, damping: 30`

### Dynamic Icon Rendering

`icon_name` is stored as a Lucide export name string in Supabase (e.g. `"Code2"`, `"Database"`). `CourseTile` imports the full Lucide namespace and resolves the component at render time with a safe `BookOpen` fallback for unknown names.

---

## Responsiveness

| Breakpoint | Sidebar | Grid |
|------------|---------|------|
| `< 768px` (mobile) | Hidden , replaced by fixed bottom nav | 1-column stack |
| `768–1023px` (tablet) | Icon-only (auto-collapsed) | 2-column (Hero full-width) |
| `≥ 1024px` (desktop) | Full width (240 px), user-collapsible | 3-column bento |

---

## Challenges

**1. `scaleX` vs `width` for the progress bar.**  
Animating CSS `width` causes layout recalculation on every frame. Using `scaleX(0 → n)` with `transformOrigin: left` achieves the same visual result entirely on the compositor thread , zero repaints, zero layout shifts.

**2. Seeded activity graph.**  
A simple `Math.sin`-based PRNG produces deterministic contribution data so the heatmap is identical between SSR and client hydration. Using `Math.random()` would cause hydration mismatches.

**3. Dynamic Lucide icons.**  
Lucide exports ~1 000 named icons. Type-safe dynamic access requires casting the namespace to `Record<string, ComponentType<LucideProps>>` with a runtime `typeof` guard for safety.

**4. Sidebar auto-collapse.**  
A `useEffect` subscribes to a `matchMedia` query so the sidebar auto-collapses on tablet (< 1024 px) and auto-expands on desktop , without a flash on first render because the default state (`false`) matches the desktop case, and the effect runs before the first paint on mobile.
