#!/usr/bin/env bash
set -e

echo "Installing dependencies..."
npm install

echo "Applying Cloudflare D1 migrations..."
npm run db:migrate

echo "Seeding demo data..."
wrangler d1 execute DB --local --file=seed.sql

echo "Setup complete. Run npm run dev to start the app."
