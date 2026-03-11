FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV CI=true
RUN corepack enable && corepack prepare pnpm@10.28.2 --activate

FROM base AS build
COPY . /usr/src/app
WORKDIR /usr/src/app

# Cache pnpm pour accélérer les builds futurs
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# ARG pour passer les variables d'environnement au build (obligatoire pour Next.js côté client)
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Génération du client Prisma (nécessaire car le frontend importe des types du backend)
RUN pnpm --filter api db:generate

# Build Next.js
RUN pnpm --filter frontend build

# Extraction isolée pour la production (contient les dépendances de prod)
RUN pnpm --filter frontend --prod --legacy deploy /out/full

FROM base AS runner
WORKDIR /app

# On ne récupère que le déploiement isolé (contient node_modules de prod)
COPY --from=build /out/full .

# On récupère aussi le dossier .next qui est nécessaire au runtime (pnpm deploy ne le prend pas par défaut)
COPY --from=build /usr/src/app/apps/frontend/.next ./apps/frontend/.next

EXPOSE 3000

# Lancement direct via pnpm
CMD ["pnpm", "--filter", "frontend", "start"]
