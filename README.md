# Takizawa Portfolio

Personal portfolio and creative software engineering showcase of **Jheryco Takizawa Natal Kristiawan** (`jtakizawa.my.id`), built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, GSAP, Three.js, and Supabase.

---

## Features

- **Editorial Hero & Interactive Sections** — Smooth GSAP entrance animations, animated role typing, interactive Design & Code Token Lab, and a responsive mobile hamburger navigation drawer (`StaggeredMenu`).
- **Selected Works & Case Studies** — Filterable project showcase with detailed modal previews and dedicated `/projects/[id]` pages.
- **Credentials & GitHub Activity (`/about`)** — Profile, technical stack, educational background, and live GitHub repository activity via `/api/github`.
- **Moderated Guestbook** — Public guestbook with appreciation reactions, nested visitor/admin replies, and admin approval workflow.
- **Contact & 3D Badge** — Contact form backed by Supabase and an interactive 3D Lanyard built with Three.js.
- **Command Palette (`Ctrl+K` / `⌘K`)** — Quick keyboard navigation across sections, projects, theme toggling, and actions.
- **Admin Studio (`/admin`)** — Protected dashboard with HttpOnly signed session cookies and Supabase Auth support for managing projects (CRUD + image uploads), site content/skills, incoming contact messages, guestbook moderation, and live global theme/color customization.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 & CSS Custom Properties
- **Animations & 3D:** GSAP, Motion, Three.js
- **Icons:** Lucide React, Hugeicons, React Icons
- **Backend & Storage:** Supabase (`@supabase/supabase-js`)
- **Analytics:** Vercel Speed Insights

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Jheryyy/porto.git
cd porto
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

```env
# Supabase Public Client
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Site URL (Canonical & Sitemap)
NEXT_PUBLIC_SITE_URL=https://jtakizawa.my.id

# Server-Side Admin Authentication (Do NOT prefix with NEXT_PUBLIC_)
ADMIN_USERNAME=
ADMIN_PASSWORD=
ADMIN_AUTH_SECRET=replace-with-random-32-char-secret

# Optional comma-separated list of Supabase Auth emails allowed as admin
# ADMIN_EMAILS=you@example.com

# Optional Supabase Service Role Key for server-side admin API routes
# SUPABASE_SERVICE_ROLE_KEY=
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run Next.js ESLint checks |

---

## Project Structure

```text
src/
├── app/                # App Router pages, layouts, metadata, and API routes
│   ├── about/          # Credentials & GitHub activity page
│   ├── admin/          # Admin Studio dashboard
│   ├── api/            # Admin auth, data CRUD, theme sync, GitHub, and image upload routes
│   └── projects/[id]/  # Dynamic project case study pages
├── components/         # UI, section, modal, theme, and admin components
├── data/               # Default portfolio content and tech stack logos
├── lib/                # Supabase client, auth helpers, project loaders, and theme utilities
└── types/              # Shared TypeScript interfaces
```
