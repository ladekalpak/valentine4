@echo off
REM Valentine Week Site - Setup Script for Windows

echo.
echo ==================================================
echo ^|  Valentine Week Site - Setup Script for Windows  ^|
echo ==================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [X] Node.js is not installed. Please install Node.js first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [V] Node.js is installed: 
node --version

REM Create empty couples_data.json if it doesn't exist
if not exist "couples_data.json" (
    echo.
    echo [!] Creating couples_data.json...
    echo. > couples_data.json
    type nul > couples_data.json
)

echo.
echo [V] Setup complete!
echo.
echo Documentation:
echo   - QUICK_START.md: Read this first!
echo   - SETUP_COMPLETE.md: What was changed
echo   - HOSTING_GUIDE.md: How to deploy
echo.
echo To run your site:
echo.
echo Step 1 - Open Command Prompt and run:
echo   npm run server
echo.
echo Step 2 - Open another Command Prompt and run:
echo   npm run dev
echo.
echo Then visit your browser: http://localhost:3000
echo.
echo Good luck! ^<3
echo.
pause
