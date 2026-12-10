@echo off
chcp 65001 >nul
title Publish Website

echo =======================================
echo    Starting auto publish...
echo =======================================
echo.

:: Call deploy.ps1 in the same folder, bypassing the execution policy
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0deploy.ps1"
set "PUBLISH_RC=%ERRORLEVEL%"

echo.
echo =======================================
if "%PUBLISH_RC%"=="0" (
  echo    Publish OK.
) else (
  echo    Publish FAILED - see the errors above.
  echo    Check your proxy, or retry manually: git push origin main
)
echo =======================================
echo.
pause
