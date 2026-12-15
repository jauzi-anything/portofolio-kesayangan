# syntax=docker/dockerfile:1.7

FROM node:24-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1
RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates openssl \
  && rm -rf /var/lib/apt/lists/*

# 1. Install full dependencies and generate Prisma client
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY prisma7.config.ts ./
RUN npm ci

# 2. Prepare an isolated Prisma CLI directory for runtime migrations
FROM base AS migrator
WORKDIR /opt/prisma
COPY package-lock.json /tmp/package-lock.json
COPY prisma ./prisma
COPY prisma7.config.ts ./
RUN node -e "\
  const fs = require('node:fs'); \
  const lock = JSON.parse(fs.readFileSync('/tmp/package-lock.json', 'utf8')); \
  const pkg = { \
    private: true, \
    dependencies: { \
      prisma: lock.packages['node_modules/prisma'].version, \
      dotenv: lock.packages['node_modules/dotenv'].version \
    } \
  }; \
  fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));" \
  && npm install --omit=dev --no-audit --no-fund \
  && rm -f /tmp/package-lock.json

# 3. Build Next.js standalone bundle (no DB connection required at build time)
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/src/generated ./src/generated
COPY . .
RUN npx next build

# 4. Minimal non-root production runtime image
FROM base AS runner
WORKDIR /app

LABEL org.opencontainers.image.title="portofolio-kesayangan" \
  org.opencontainers.image.description="Personal portfolio website (Next.js 16 + Prisma 7)" \
  org.opencontainers.image.source="https://github.com/jauzi-anything/portofolio-kesayangan"

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
RUN mkdir -p /app/.next/cache && chown -R nextjs:nodejs /app/.next

COPY --from=migrator --chown=nextjs:nodejs /opt/prisma /opt/prisma
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
  && chmod +x /usr/local/bin/docker-entrypoint.sh

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

ENTRYPOINT ["docker-entrypoint.sh"]
