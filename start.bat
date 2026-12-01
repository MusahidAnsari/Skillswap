@echo off
echo ========================================
echo   SkillSwap - Starting Application
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/4] Checking Node.js version...
node --version
echo.

echo [2/4] Starting Backend Server...
start "SkillSwap Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
echo Backend started on http://localhost:5000
echo.

echo [3/4] Starting Frontend Server...
start "SkillSwap Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 3 /nobreak >nul
echo Frontend started on http://localhost:5173
echo.

echo [4/4] Opening browser...
timeout /t 5 /nobreak >nul
start http://localhost:5173
echo.

echo ========================================
echo   SkillSwap is now running!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press any key to stop all servers...
pause >nul

echo.
echo Stopping servers...
taskkill /FI "WindowTitle eq SkillSwap Backend*" /T /F >nul 2>nul
taskkill /FI "WindowTitle eq SkillSwap Frontend*" /T /F >nul 2>nul
echo Servers stopped.
echo.
pause
