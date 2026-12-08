param(
  [switch]$BackendOnly
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

function Start-ServiceTerminal {
  param(
    [string]$Name,
    [string]$WorkingDirectory,
    [string]$Command
  )

  $title = "My Research - $Name"
  $encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes(
    "Set-Location -LiteralPath '$WorkingDirectory'; Write-Host '[$Name] starting...' -ForegroundColor Cyan; $Command"
  ))
  Start-Process powershell.exe -ArgumentList @(
    '-NoExit', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', $encoded
  )
}

Write-Host 'Starting My Research services...' -ForegroundColor Green

Start-ServiceTerminal 'API Gateway :8080' "$root\backend\services\api-gateway" 'npm run dev'
Start-ServiceTerminal 'Auth Service :8081' "$root\backend\services\auth-service" 'npm run dev'
Start-ServiceTerminal 'User Service :8082' "$root\backend\services\user-service" 'npm run dev'
Start-ServiceTerminal 'Project Service :8083' "$root\backend\services\project-service" 'npm run dev'
Start-ServiceTerminal 'Document Service :8084' "$root\backend\services\document-service" 'npm run dev'
Start-ServiceTerminal 'Discovery Service :8085' "$root\backend\services\discovery-service" 'npm run dev'

$python = Join-Path $root '.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) {
  Write-Warning "Python virtual environment not found at $python. Python services were not started."
} else {
  Start-ServiceTerminal 'Document Processing :8090' "$root\backend\services\document-processing" "& '$python' -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8090"
  Start-ServiceTerminal 'Embedding Service :8091' "$root\backend\services\embedding-service" "& '$python' -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8091"
  Start-ServiceTerminal 'Research AI :8092' "$root\backend\services\research-ai-service" "& '$python' -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8092"
}

if (-not $BackendOnly) {
  Start-ServiceTerminal 'Frontend :3000' "$root\frontend" 'npm run dev'
}

Write-Host 'All requested service terminals have been opened.' -ForegroundColor Green
Write-Host 'Stop them by closing the service terminals. Database migrations are not run automatically.' -ForegroundColor Yellow
