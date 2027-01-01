#!/usr/bin/env bash
# Starts the backend and the website together
cd "$(dirname "$0")"
node backend/server.js &
API=$!
trap "kill $API" EXIT
cd frontend && npm run dev -- --host
