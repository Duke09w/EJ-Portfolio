@echo off
setlocal
title EJ Portfolio
cd /d "%~dp0" || goto failed
echo For instant viewing, open "Open Portfolio.html" in the extracted folder.
if not exist "package.json" (
  echo Extract the entire ZIP before running this launcher.
  goto failed
)
echo Checking Node.js...
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)" >nul 2>&1
if errorlevel 1 (
  echo Install Node.js 24 LTS from https://nodejs.org/ and reopen this file.
  pause
  exit /b 1
)
if not exist "node_modules\.bin\next.cmd" (
  echo Installing the portfolio dependencies for first use...
  call npm ci --no-audit --no-fund
  if errorlevel 1 goto failed
)
echo If the browser does not open, visit http://127.0.0.1:3215/ when ready.
echo Keep this window open while viewing the portfolio. Press Ctrl+C to stop.
start "" /b powershell.exe -NoProfile -Command "for ($i=0; $i -lt 90; $i++) { try { $r=Invoke-WebRequest -UseBasicParsing http://127.0.0.1:3215/ -TimeoutSec 120; if ($r.Content.Contains('Emmanuel')) { Start-Process 'http://127.0.0.1:3215/'; break } } catch {} Start-Sleep -Seconds 1 }"
call npm run dev -- --webpack --hostname 127.0.0.1 --port 3215
if not errorlevel 1 goto stopped
:failed
echo Portfolio startup failed. Check the messages above.
pause
exit /b 1
:stopped
echo Portfolio server stopped.
pause
