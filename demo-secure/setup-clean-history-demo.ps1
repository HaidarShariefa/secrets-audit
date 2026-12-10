# Builds a throwaway git repo from .\app with a clean history (no secrets ever committed).
# Usage: .\setup-clean-history-demo.ps1 [-Target <dir>]
param([string]$Target = (Join-Path ([System.IO.Path]::GetTempPath()) ("secrets-clean-demo-" + [guid]::NewGuid().ToString("N").Substring(0, 8))))

$ErrorActionPreference = "Stop"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path

if (Test-Path $Target) { throw "Refusing to use $Target : it already exists." }

New-Item -ItemType Directory -Path $Target | Out-Null
Copy-Item -Path (Join-Path $here "app\*") -Destination $Target -Recurse -Force
Set-Location $Target

git init -q
git config core.autocrlf false
git config user.name "demo"
git config user.email "demo@example.com"
git add -A
git commit -qm "Initial commit"

Write-Host "Demo repo created at: $Target"
Write-Host "Open that folder in your terminal, start your agent there, and paste the prompt."
