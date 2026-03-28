@echo off
echo Finding process using port 5000...
echo.

netstat -ano | findstr :5000
if %ERRORLEVEL% NEQ 0 (
    echo Port 5000 is free!
    pause
    exit /b 0
)

echo.
echo Enter the PID number from above, then press Enter to kill it.
echo Or press Ctrl+C to cancel.
set /p PID="PID: "

if "%PID%"=="" (
    echo No PID entered. Exiting.
    pause
    exit /b 1
)

taskkill /PID %PID% /F
if %ERRORLEVEL% EQU 0 (
    echo.
    echo Process killed successfully!
    echo Port 5000 is now free.
) else (
    echo.
    echo Failed to kill process. You may need administrator privileges.
)

pause
