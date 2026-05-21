#!/bin/sh
set -e

echo "Waiting for database to be ready..."
until npx prisma db push --accept-data-loss 2>/dev/null; do
  echo "Database is unavailable - sleeping"
  sleep 2
done

echo "Running database migrations..."
npx prisma migrate deploy 2>/dev/null || echo "No migrations to run"

echo "Generating Prisma client..."
npx prisma generate

echo "Starting application..."
exec "$@"
