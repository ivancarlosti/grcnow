#!/bin/sh
set -e

echo "[api] waiting for database…"
ATTEMPTS=0
until node scripts/db-check.mjs ping >/dev/null 2>&1; do
  ATTEMPTS=$((ATTEMPTS + 1))
  if [ "$ATTEMPTS" -ge 40 ]; then
    echo "[api] database unreachable after 40 attempts" >&2
    exit 1
  fi
  sleep 2
done

echo "[api] applying migrations…"
node ./node_modules/prisma/build/index.js migrate deploy || npx prisma migrate deploy

if [ "${SEED_DEMO:-true}" = "true" ]; then
  echo "[api] seeding (idempotent)…"
  node scripts/db-check.mjs seed-check && echo "[api] data already present, skipping seed" || npx tsx prisma/seed.ts || true
fi

echo "[api] starting…"
exec node dist/main.js
