# PowerShell script to start the server
Write-Host "Starting MaxMum Pharmacy Management System Backend..." -ForegroundColor Green
Write-Host ""

# Change to script directory
Set-Location $PSScriptRoot

# Try to find Node.js
$nodePath = $null

# Check if node is in PATH
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodePath = "node"
} elseif (Test-Path "C:\Program Files\nodejs\node.exe") {
    $nodePath = "C:\Program Files\nodejs\node.exe"
} elseif (Test-Path "C:\Program Files (x86)\nodejs\node.exe") {
    $nodePath = "C:\Program Files (x86)\nodejs\node.exe"
} else {
    Write-Host "ERROR: Node.js not found!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "Starting server on http://localhost:5000" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Start the server
& $nodePath server.js
