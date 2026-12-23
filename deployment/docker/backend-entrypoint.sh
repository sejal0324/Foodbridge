#!/bin/sh
# Applies pending migrations (forward-only) when RUN_MIGRATIONS=true, then starts the API.
# SEED_DEMO_DATA=true fills an empty database with demo data first (demo sites only).
set -e
if [ "${RUN_MIGRATIONS:-false}" = "true" ]; then
  # A database that sleeps when idle needs a few seconds to accept connections.
  tries=0
  until node dist/db/migrate.js up; do
    tries=$((tries + 1))
    [ "$tries" -lt 6 ] || exit 1
    sleep 5
  done
fi
if [ "${SEED_DEMO_DATA:-false}" = "true" ]; then
  : "${DEMO_PASSWORD:?set DEMO_PASSWORD}" "${DEMO_ADMIN_PASSWORD:?set DEMO_ADMIN_PASSWORD}"
  # The seed refuses to run in production mode, and stops if the database already has users.
  NODE_ENV=development node dist/db/seed.js > /dev/null || echo "Demo data not added (the database may already have it)."
fi
exec node dist/server.js
