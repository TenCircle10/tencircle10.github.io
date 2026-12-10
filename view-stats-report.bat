@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo ============================================
echo   Site Stats - local report
echo ============================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo Please install Node.js, then double-click this file again.
  echo.
  pause
  exit /b 1
)

rem Read the password with hidden input via PowerShell; it lives only in that
rem process and its child node process - never echoed, never written to a file.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s = Read-Host 'Enter stats password' -AsSecureString; $p = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)); $env:PASSWORD = $p; node '.\tools\decrypt_stats.js'; exit $LASTEXITCODE"
if errorlevel 1 (
  echo.
  echo [ERROR] Decryption failed. Wrong password, or the vault file is broken.
  echo.
  pause
  exit /b 1
)

echo.
echo Opening the local report in your browser...
start "" "%~dp0stats-local-report.html"
endlocal
