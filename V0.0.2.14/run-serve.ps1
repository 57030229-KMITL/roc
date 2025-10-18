# Run this in PowerShell to serve the project folder via HTTP
param(
  [int]$Port = 8000
)
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js not found in PATH. Please install Node.js or run the server another way."
  exit 1
}
Push-Location -Path (Split-Path -Parent $MyInvocation.MyCommand.Path)
node .\tools\serve.js $Port
Pop-Location
