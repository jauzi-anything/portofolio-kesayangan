#!/bin/sh
set -eu

DB_URL="${DATABASE_URL_UNPOOLED:-${DIRECT_URL:-${DATABASE_URL:-}}}"

if [ "${SKIP_MIGRATIONS:-false}" != "true" ] && [ -n "$DB_URL" ]; then
  echo "[entrypoint] Applying database migrations..."
  attempt=1
  max_attempts=3
  until (cd /opt/prisma && ./node_modules/.bin/prisma migrate deploy); do
    if [ "$attempt" -ge "$max_attempts" ]; then
      echo "[entrypoint] Database migration failed after ${max_attempts} attempts." >&2
      exit 1
    fi
    echo "[entrypoint] Migration attempt ${attempt} failed; retrying in 3s..."
    attempt=$((attempt + 1))
    sleep 3
  done
else
  echo "[entrypoint] Skipping database migrations (no database URL set or SKIP_MIGRATIONS=true)."
fi

echo "[entrypoint] Starting Next.js server on ${HOSTNAME:-0.0.0.0}:${PORT:-3000}..."
exec node /app/server.js
