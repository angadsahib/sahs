Write-Host "Starting local web server for testing includes..." -ForegroundColor Green
Write-Host ""
Write-Host "The server will be available at: http://localhost:8000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Red
Write-Host ""
python -m http.server 8000
