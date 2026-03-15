# Stage 1: Build
FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV CI=true
RUN corepack enable && corepack prepare pnpm@10.32.1 --activate

FROM base AS build
COPY . /usr/src/app
WORKDIR /usr/src/app

# Cache pnpm pour accélérer les builds futurs
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

RUN pnpm --filter backend db:generate
RUN pnpm --filter backend build

# pnpm deploy crée un dossier contenant uniquement 'backend' et ses dépendances de prod
RUN pnpm --filter backend --prod --legacy deploy /out/full

RUN cp -r apps/backend/dist /out/full/dist && cp -r apps/backend/prisma /out/full/prisma

FROM base AS runner
WORKDIR /app

# On ne récupère que le dossier "déployé" (élagué et prêt pour la prod)
COPY --from=build /out/full .

EXPOSE 3001

# Lancement direct avec node pour plus de légèreté
CMD ["node", "dist/src/main"]
