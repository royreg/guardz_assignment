#!/bin/bash

# Load environment variables from .env file
set -o allexport
source .env
set +o allexport

# Run PostgreSQL Docker container
docker run -d \
  --name "postgres" \
  -e POSTGRES_DB="postgres" \
  -e POSTGRES_USER="$DB_ADMIN_USER" \
  -e POSTGRES_PASSWORD="$DB_ADMIN_PASSWORD" \
  -p "$DB_PORT:5432" \
  postgres:latest

npm run db:init
npm run migration:run