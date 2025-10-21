@echo off
echo 🎵 Audio Migration Script for Windows
echo.
echo This script will help you migrate your audio files from a flat structure
echo to the new versioned structure (v1 and v2).
echo.
echo Before running this script:
echo 1. Create a folder: public\audio\flat\
echo 2. Copy all your existing audio files there
echo 3. Then run this script
echo.
pause

echo Running migration script...
node migrate-audio.js

echo.
echo Migration complete! Check the output above for any errors.
echo.
pause
