@echo off
set PORT=8000
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js not found in PATH. Please install Node.js.
  pause
  exit /b 1
)
cd /d "%~dp0"
node tools\serve.js %PORT%
pause
