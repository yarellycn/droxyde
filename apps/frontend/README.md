# Droxyde

A real-time messaging application inspired by Discord, built as a monorepo with a NestJS API, a Next.js web frontend, and an Electron desktop client.

🌐 **Live demo:** https://droxyde.feat-tech.fr

---

## Features

- 💬 Real-time messaging in servers and channels via WebSocket
- 👥 Server management (create, join, leave, invite links)
- 🔒 Role-based permissions (ban, kick, role assignment)
- 📩 Private messages (DM) between users
- 😀 Emoji reactions on messages (channels and DMs)
- 🟢 Real-time online/offline status
- 🌍 Multilingual interface (FR / EN)
- 🖥️ Native desktop app via Electron with OS notifications
- ⭐ Reputation system (Heroxydien / Darkoxydien)
- 🎬 GIF integration

---

## Architecture

The project uses a monorepo structure managed with **Turborepo** and **pnpm workspaces**:

```
T-DEV-600-MPL_1/
├── apps/
│   ├── backend/       # NestJS API — REST + WebSocket (port 3001)
│   ├── frontend/      # Next.js App Router (port 3000)
│   └── desktop/       # Electron desktop client
├── packages/
│   ├── types/         # Shared TypeScript types
│   └── typescript-config/  # Shared TS configuration
└── database/          # Local Supabase configuration
```

---

## Prerequisites

- **Node.js** v22 LTS or higher (recommended: use [fnm](https://github.com/Schniz/fnm))
- **pnpm** v10+ (managed via corepack)
- **Docker** (required for the local Supabase database)

### Install Node 22 via fnm

```bash
fnm install 22
fnm use 22
fnm default 22
```

### Install pnpm via corepack

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

---

## Getting Started

### 1. Clone and install dependencies

```bash
git clone https://github.com/EpitechMscProPromo2028/T-DEV-600-MPL_1.git
cd T-DEV-600-MPL_1
pnpm install
```

### 2. Database Setup

The project uses a local Supabase instance running in Docker.

```bash
cd database
npx supabase start
```

The database will be available on port `54332`.
Supabase Studio is accessible at http://127.0.0.1:54323.

### 3. Environment Variables

#### Backend — `apps/backend/.env`

```env
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:54332/postgres"
BETTER_AUTH_SECRET=your_secret_here
BETTER_AUTH_URL=http://localhost:3001/api/auth
FRONTEND_URL=http://localhost:3000
PORT=3001
```

#### Frontend — `apps/frontend/.env`

```env
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:54332/postgres"
BETTER_AUTH_SECRET=your_secret_here
BETTER_AUTH_URL=http://localhost:3001/api/auth
FRONTEND_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001/api
PORT=3001
```

> Generate a secure secret with: `openssl rand -base64 20`

### 4. Database Migration

```bash
pnpm --filter backend db:generate
pnpm --filter backend db:push
```

---

## Running the project

### Web application (recommended)

Open **3 separate terminals**:

**Terminal 1 — Backend:**

```bash
pnpm --filter backend dev
```

**Terminal 2 — Frontend:**

```bash
pnpm --filter frontend dev
```

The app is available at http://localhost:3000

### Desktop application (Electron)

After starting the backend and frontend, open a **3rd terminal**:

```bash
cd apps/desktop
pnpm dev
```

> The Electron window will open and load the frontend automatically.

> **Note for Windows users:** Electron uses a cross-platform `start.js` script to locate the correct binary regardless of OS.

### Run everything with Turbo (web only)

```bash
pnpm dev
```

> Note: This does not include the Electron desktop app. Launch it separately as described above.

---

## Turbo Commands

All commands can be run from the root of the project:

| Command                             | Description                        |
| ----------------------------------- | ---------------------------------- |
| `pnpm dev`                          | Start all apps in development mode |
| `pnpm build`                        | Build all packages and apps        |
| `pnpm lint`                         | Lint the entire codebase           |
| `pnpm --filter backend db:generate` | Regenerate Prisma client           |
| `pnpm --filter backend db:push`     | Sync schema with database          |
| `pnpm --filter backend db:migrate`  | Run Prisma migrations              |
| `pnpm --filter backend db:reset`    | Reset the database                 |

---

## Tech Stack

| Layer    | Technology                                                   |
| -------- | ------------------------------------------------------------ |
| Backend  | NestJS, Prisma 7, Better Auth, Socket.io                     |
| Frontend | Next.js 16 (App Router), Tailwind CSS, next-intl, Ant Design |
| Desktop  | Electron 41, electron-forge                                  |
| Database | PostgreSQL via Supabase                                      |
| Monorepo | Turborepo, pnpm workspaces                                   |
| Auth     | Better Auth (email + username)                               |
| CI/CD    | GitHub Actions, Docker, GHCR                                 |

---

## Project Structure

### Backend (`apps/backend/src`)

```
src/
├── auth/          # Better Auth configuration
├── ban/           # Ban system
├── category/      # Channel categories
├── channel/       # Channel management
├── gif/           # GIF API integration
├── invite/        # Invitation links
├── message/       # Channel messages
├── notify/        # Notifications
├── privateMessage/# Direct messages
├── reaction/      # Emoji reactions (channels + DMs)
├── reputation/    # Reputation system (Heroxydien/Darkoxydien)
├── role/          # Role management
├── server/        # Server management
├── service/       # WebSocket gateway + typing service
└── user/          # User management + friends
```

### Frontend (`apps/frontend/src`)

```
src/
├── api/           # API call functions
├── app/           # Next.js pages (App Router)
├── components/    # Reusable UI components
├── hooks/         # React hooks (socket, user, server context)
├── i18n/          # Internationalization (FR/EN)
├── messages/      # Translation files
├── providers/     # Auth gate
└── services/      # Business logic services
```

### Desktop (`apps/desktop/src`)

```
src/
├── main.ts        # Electron main process (window + notifications)
└── preload.ts     # Secure bridge between main and renderer
```

---

## Git Workflow

We use a feature-branch workflow:

- `main` → Production (auto-deploy via GitHub Actions)
- `dev` → Integration branch
- `feature/xxx` → Individual feature branches

### Branch naming convention

```
feature/status-online
feature/reactions
feature/reputation
fix/electron-windows
```

### Commit message convention

```
[ADD] New feature
[FIX] Bug fix
[UPDATE] Modification of existing feature
[MERGE] Conflict resolution
```

---

## Deployment

The application is automatically deployed to a VPS on every push to `main` via GitHub Actions:

1. Docker images are built and pushed to GitHub Container Registry (GHCR)
2. The VPS pulls the new images and restarts the containers via SSH

**Production URL:** https://droxyde.feat-tech.fr

---

## Contributing

1. Create a branch from `dev`: `git checkout -b feature/my-feature`
2. Make your changes and commit with descriptive messages
3. Push your branch: `git push origin feature/my-feature`
4. Merge into `dev` after testing locally
5. Never push directly to `main`
