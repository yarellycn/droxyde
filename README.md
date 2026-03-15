# Droxyde

A monorepo project managed with Turborepo, featuring a NestJS API and a Web application.

## Prerequisites

- Node.js (v22 or higher recommended)
- pnpm (package manager)
- Docker (required for local Supabase database)

## Architecture

The project uses a monorepo structure to share configurations and code between different parts of the system:

- apps/backend: NestJS API using Prisma 7 and Better-Auth.
- apps/frontend: Frontend application (Next.js).
- database: Local Supabase configuration and database management.
- packages/eslint-config: Shared ESLint configurations.
- packages/typescript-config: Shared TypeScript configurations.

## Getting Started

### 1. Installation

Install all dependencies from the root directory:

```bash
pnpm install
```

### 2. Database Setup

The project uses a local Supabase instance.

```bash
turbo db:start
```

The database will be available on port 54322, and the Supabase Studio will be accessible at http://127.0.0.1:54323.

### 3. Environment Variables

Create a .env file in apps/backend with the following variables:

```env
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres"
BETTER_AUTH_SECRET=your_secret_here
BETTER_AUTH_URL=http://localhost:3001
FRONTEND_URL=http://localhost:3000
```

### 4. Database Migration

Synchronize your database schema with Prisma:

```bash
turbo db:migrate
```

## Using Turbo

Turborepo is used to manage the pipeline and caching of tasks across the project.
This means that you can run all of the listed commands at the root of the project.

### Core Commands

- Run all applications in development mode:

    ```bash
    turbo dev
    ```

- Build all packages and apps:

    ```bash
    turbo build
    ```

- Lint the entire codebase:

    ```bash
    turbo lint
    ```

- Database operations (prisma commands):

    ```bash
    turbo db:migrate
    turbo db:push
    turbo db:reset
    ```

## Development Workflow

1. Always start the database first in the database directory.
2. Use pnpm install at the root to keep the lockfile synchronized.
3. Use turbo commands from the root to ensure all workspace dependencies are handled correctly.
