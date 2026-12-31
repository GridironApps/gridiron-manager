@echo off
cd /d "%~dp0"
set PORT=8000

echo Starting local server for Gridiron Manager on http://localhost:%PORT%/ ...
start "" http://localhost:%PORT%/

where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server %PORT%
) else (
  py -m http.server %PORT%
)
