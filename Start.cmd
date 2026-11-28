@echo off
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Building XP Settle requires Node.js 22 or later.
  pause
  exit /b 1
)
:launch
node "%~dp0app.mjs" --managed --open %*
if "%errorlevel%"=="42" goto launch
if errorlevel 1 pause
