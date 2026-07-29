[CmdletBinding()]
param(
  [switch]$SkipInstall,
  [switch]$SkipE2E
)

$ErrorActionPreference = 'Stop'
$env:CI = 'true'
$projectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)

Set-Location -LiteralPath $projectRoot

if (-not $SkipInstall) {
  & pnpm install --frozen-lockfile
  if ($LASTEXITCODE -ne 0) { throw 'pnpm install non riuscito.' }
}

& pnpm test
if ($LASTEXITCODE -ne 0) { throw 'Unit test non superati.' }

& pnpm build
if ($LASTEXITCODE -ne 0) { throw 'Build non riuscita.' }

if (-not $SkipE2E) {
  & pnpm test:e2e
  if ($LASTEXITCODE -ne 0) { throw 'Test end-to-end non superati.' }
}

Write-Host 'Release verificata con successo.'
