#!/usr/bin/env bash
# Start the site on http://localhost:5173/ruain_french_v1/ with the right Node version, whatever your terminal uses.
# Usage: ./start.sh          → local development (reloads as you save)
#        ./start.sh phone    → also reachable from your phone on the same Wi-Fi
#        ./start.sh preview  → build the production site and serve it (same as the hosted site)
set -e
cd "$(dirname "$0")"
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  . "$NVM_DIR/nvm.sh"
  nvm use >/dev/null 2>&1 || nvm install >/dev/null
fi
[ -d node_modules ] || npm ci
case "${1:-dev}" in
  phone) npm run phone ;;
  preview) npm run build && npm run preview ;;
  *) npm run dev ;;
esac
