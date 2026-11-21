#!/usr/bin/env bash
# One-time setup on Mac/Linux. Installs everything INSIDE this folder (node_modules/).
set -e
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then
  echo "Node.js is not installed. Install Node 22 LTS from https://nodejs.org then run this again."; exit 1
fi
echo "Using Node $(node -v)"
npm ci
echo ""
echo "Done. Start the site with:  npm run dev"
