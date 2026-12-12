# Event Ticket Booking System

Monorepo for the Event Ticket Booking System, organized into `frontend` and `backend` npm workspaces.

## Tech Stack

- **Backend**: Node.js, TypeScript, Express.js, Prisma ORM, Neon PostgreSQL, Zod, JWT, bcrypt, Vitest, Supertest
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn/ui, lucide-react, Formik, Zod, TanStack Query, React Router, Vitest, React Testing Library
- **Tooling**: npm workspaces, ESLint, Prettier, Vercel

## Getting Started

1. Install dependencies from the repository root:

   ```bash
   npm install
   ```

2. Copy environment variable templates:

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

3. Generate the Prisma client:

   ```bash
   npm --workspace=backend run prisma:generate
   ```

4. Start the development servers:

   ```bash
   # Backend (http://localhost:8000)
   npm run dev:backend

   # Frontend (http://localhost:5173)
   npm run dev:frontend
   ```

## Scripts

- `npm run dev:backend` — Start backend dev server
- `npm run dev:frontend` — Start frontend dev server
- `npm run build` — Build both backend and frontend
- `npm run typecheck` — Run TypeScript checks across workspaces
- `npm run test` — Run all Vitest test suites
- `npm run lint` — Run ESLint across the monorepo
- `npm run format:check` — Check formatting with Prettier
