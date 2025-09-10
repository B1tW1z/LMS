# ACMS – Attendance and Curriculum Management System

Smart attendance, QR tools, and productivity management for educational institutions. Built with React, TypeScript, Vite, Tailwind, and shadcn/ui.

## Quick start

```bash
git clone https://github.com/B1tW1z/LMS.git
cd LMS
npm install
npm run dev
```

Visit http://localhost:8080 (or the Vite URL shown in the terminal).

## Scripts

- `npm run dev`: Start the Vite dev server
- `npm run build`: Production build
- `npm run preview`: Preview the production build
- `npm run lint`: Lint code (if configured)

## Environment

Create an `.env` (or `.env.local`) if needed and add your keys. Example:

```env
# Example — adjust to your setup
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Note: `.env*` is ignored by git. See `.env.example` if present.

## Project structure

- `src/components/ui/` – UI primitives (shadcn/ui) and `Navbar`
- `src/components/` – App components (dashboards, QR, analytics)
- `src/pages/` – Route pages
- `server/` – Local SQLite database files and server helpers
- `supabase/` – Supabase config (optional)

## Features

- Global `Navbar` with theme toggle and quick links
- Role-based dashboards for students, teachers, and admins
- QR generation and scanning
- Live attendance, history, and analytics

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- TanStack Query
- SQLite (local dev data)

## Conventions

- Color tokens and gradients are defined in `src/index.css` as CSS variables (HSL)
- Tailwind config maps variables to utility classes
- Prefer meaningful names, early returns, and minimal nesting

## Deployment

Build and host the `dist/` folder on any static host (Netlify, Vercel, etc.):

```bash
npm run build
npm run preview # optional
```

## License

MIT

