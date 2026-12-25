#!/usr/bin/env bash
# One-time setup on Mac/Linux. Installs everything INSIDE this folder (node_modules/).
set -e
cd "$(dirname "$0")"
# Use nvm (if installed) to switch to the Node version in .nvmrc (22), installing it when missing.
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  . "$NVM_DIR/nvm.sh"
  nvm install >/dev/null
  nvm use >/dev/null
fi
if ! command -v node >/dev/null; then
  echo "Node.js is not installed. Install Node 22 LTS from https://nodejs.org then run this again."; exit 1
fi
echo "Using Node $(node -v)"
npm ci
echo ""
echo "Done. Start the site with:  ./start.sh   (or: nvm use && npm run dev)"
