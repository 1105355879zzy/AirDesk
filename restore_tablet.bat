@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist "backend\.venv\Scripts\python.exe" (
    echo [AirDesk] Environment not initialized yet. Please run start_airdesk.bat once first.
    pause
    exit /b 1
)

"backend\.venv\Scripts\python.exe" "scripts\launch_airdesk.py" --restore-tablet
pause
