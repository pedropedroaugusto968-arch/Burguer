@echo off
cd /d "%~dp0"
title BURGER STUDIO
where node >nul 2>&1
if not errorlevel 1 (
  node serve.mjs --open
  pause
  exit /b
)
where py >nul 2>&1
if not errorlevel 1 (
  py -3 launch.py
  pause
  exit /b
)
where python >nul 2>&1
if not errorlevel 1 (
  python launch.py
  pause
  exit /b
)
echo Instale Node.js ou Python 3 para abrir o site localmente.
echo O projeto compilado ja esta na pasta dist. Nao precisa de npm install.
pause
