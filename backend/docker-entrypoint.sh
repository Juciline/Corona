#!/bin/sh
set -e

echo "Waiting for database to be ready..."
until npx prisma migrate deploy 2>&1; do
  echo "Database is unavailable - sleeping"
  sleep 2
done

echo "Starting application..."
exec "$@"
