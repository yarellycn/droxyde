FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV CI=true
RUN corepack enable && corepack prepare pnpm@10.32.1 --activate

FROM base AS build
COPY . /usr/src/app
WORKDIR /usr/src/app

RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# On génère Prisma 
RUN pnpm --filter backend db:generate

# Le build génére un dossier "standalone"
RUN pnpm --filter frontend build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

# On copie les dossiers publics et statiques
COPY --from=build /usr/src/app/apps/frontend/public ./apps/frontend/public
COPY --from=build /usr/src/app/apps/frontend/.next/static ./apps/frontend/.next/static

# On copie le mini server généré par le mode standalone
COPY --from=build /usr/src/app/apps/frontend/.next/standalone ./

EXPOSE 3000

CMD ["node", "apps/frontend/server.js"]
