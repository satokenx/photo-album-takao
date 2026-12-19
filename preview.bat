@echo off
cd /d "%~dp0"
where npx >nul 2>nul
if errorlevel 1 goto ps
if not exist out\index.html (
  echo Building the album. Please wait...
  call npm install
  call npm run build
)
start "" http://localhost:3000
npx --yes serve out -l 3000
goto end
:ps
echo Opening the album...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\preview-server.ps1"
:end
