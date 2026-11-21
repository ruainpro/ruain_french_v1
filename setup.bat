@echo off
REM One-time setup on Windows. Installs everything INSIDE this folder (node_modules\).
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Install Node 22 LTS from https://nodejs.org then run this again. & exit /b 1)
echo Using Node:
node -v
call npm ci
echo.
echo Done. Start the site with:  npm run dev
