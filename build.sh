#!/bin/bash

# 1. Ask the user for input
read -p "Enter a build target (e.g., 'win', 'mac', 'mac-arm', 'linux', 'web'): " target

# Convert the input to lowercase to make it case-insensitive
target_lower="${target,,}"

# 2. Check the value
case "$target_lower" in
    "win")
        echo "[SUCCESS] The user entered 'win'. Starting build process..."
        npm run build:win
        ;;
    "mac")
        echo "[SUCCESS] The user entered 'mac'. Starting build process..."
        npm run build:mac
        ;;
    "mac-arm")
        echo "[SUCCESS] The user entered 'mac-arm'. Starting build process..."
        npm run build:mac-arm
        ;;
    "linux")
        echo "[SUCCESS] The user entered 'linux'. Starting build process..."
        npm run build:linux
        ;;
    "web")
        echo "[SUCCESS] The user entered 'web'. Starting build process..."
        npm run build:web
        ;;
    "host"|"dev") # This handles the OR condition
        echo "[SUCCESS] Starting devhost..."
        grunt play
        ;;
    *)
        echo "[NOTICE] Value is not a valid target. You entered: $target"
        ;;
esac

# Pause replacement in Bash
read -n 1 -s -r -p "Press any key to continue..."
echo ""
