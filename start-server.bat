@echo off
echo Starting MaxMum Pharmacy Management System Backend...
echo.

cd /d "%~dp0"

REM Check if node is available
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Node.js not found in PATH.
    echo Trying common installation path...
    if exist "C:\Program Files\nodejs\node.exe" (
        "C:\Program Files\nodejs\node.exe" server.js
    ) else (
        echo ERROR: Node.js not found!
        echo Please install Node.js from https://nodejs.org/
        pause
        exit /b 1
    )
) else (
    node server.js
)

pause
