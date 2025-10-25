@echo off
echo Starting local web server for testing includes...
echo.
echo The server will be available at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.
python -m http.server 8000
pause
