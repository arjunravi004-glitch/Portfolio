@echo off
cd /d "%~dp0"
echo Installing project dependencies (first run only)...
call npm install
if errorlevel 1 (
  echo.
  echo npm install failed. Please install Node.js LTS from https://nodejs.org/ and try again.
  pause
  exit /b 1
)
echo Starting the full Nuxt development site...
call npm run dev
pause
