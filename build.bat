@echo off
setlocal enabledelayedexpansion

:: 1. Ask the user for input
set /p "target=Enter a build target (e.g., 'win', 'mac', 'mac-arm', 'linux', 'web'): "

:: 2. Check the value (using /i makes it case-insensitive)
if /i "%target%"=="win" (
    cls
    echo [SUCCESS] The user entered 'win'. Starting build process...
    npm run build:win
    
) else if /i "%target%"=="mac" (
    cls
    echo [SUCCESS] The user entered 'mac'. Starting build process...
    npm run build:mac
    
) else if /i "%target%"=="mac-arm" (
    cls
    echo [SUCCESS] The user entered 'mac-arm'. Starting build process...
    npm run build:mac-arm
    
) else if /i "%target%"=="linux" (
    cls
    echo [SUCCESS] The user entered 'linux'. Starting build process...
    npm run build:linux
    
) else if /i "%target%"=="web" (
    cls
    echo [SUCCESS] The user entered 'web'. Starting build process...
    npm run build:web
    
) else if /i "%target%"=="host" else if /i "%target%"=="dev" (
    cls
    echo [SUCCESS] Starting devhost...
    grunt play
    
) else (
    echo [NOTICE] Value is not a valid target. You entered: %target%
)

pause