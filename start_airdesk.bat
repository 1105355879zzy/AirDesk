@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"

if not exist "backend\.venv\Scripts\uvicorn.exe" (
    call :setup_venv
    if errorlevel 1 exit /b 1
)

if not exist "frontend\dist\index.html" (
    call :build_frontend
    if errorlevel 1 exit /b 1
)

if not exist "frontend\dist\index.html" (
    echo [AirDesk] Frontend build failed.
    pause
    exit /b 1
)

if exist "backend\.venv\Scripts\pythonw.exe" (
    start "" "backend\.venv\Scripts\pythonw.exe" "scripts\tray_airdesk.py" %*
) else (
    start "" /b "backend\.venv\Scripts\python.exe" "scripts\tray_airdesk.py" %*
)
exit /b 0

:setup_venv
echo [AirDesk] First-time setup: preparing Python virtual environment in backend\.venv ...
where uv >nul 2>nul
if not errorlevel 1 (
    if not exist "backend\.venv\Scripts\python.exe" (
        uv venv "backend\.venv"
        if errorlevel 1 (
            echo [AirDesk] Failed to create venv with uv.
            pause
            exit /b 1
        )
    )
    echo [AirDesk] Installing backend dependencies with uv ...
    uv pip install --python "backend\.venv\Scripts\python.exe" -r "backend\requirements.txt"
    if errorlevel 1 (
        echo [AirDesk] Dependency installation failed. Please check network and retry.
        pause
        exit /b 1
    )
    exit /b 0
)

set "SYS_PY="
where py >nul 2>nul && set "SYS_PY=py -3"
if not defined SYS_PY (
    where python >nul 2>nul && set "SYS_PY=python"
)
if not defined SYS_PY (
    echo [AirDesk] Python 3.11+ not found. Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)
if not exist "backend\.venv\Scripts\python.exe" (
    !SYS_PY! -m venv "backend\.venv"
    if errorlevel 1 (
        echo [AirDesk] Failed to create Python virtual environment.
        pause
        exit /b 1
    )
)
echo [AirDesk] Installing backend dependencies with pip ...
"backend\.venv\Scripts\python.exe" -m pip install --upgrade pip
"backend\.venv\Scripts\python.exe" -m pip install -r "backend\requirements.txt"
if errorlevel 1 (
    echo [AirDesk] Dependency installation failed. Please check network and retry.
    pause
    exit /b 1
)
exit /b 0

:build_frontend
echo [AirDesk] First-time setup: building frontend assets ...
pushd frontend
where pnpm >nul 2>nul
if not errorlevel 1 (
    if not exist "node_modules" call pnpm install
    call pnpm build
) else (
    where npm >nul 2>nul
    if errorlevel 1 (
        popd
        echo [AirDesk] Node.js 20+ ^(pnpm/npm^) not found. Please install Node.js from https://nodejs.org/
        pause
        exit /b 1
    )
    if not exist "node_modules" call npm install
    call npm run build
)
popd
exit /b 0
