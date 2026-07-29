[CmdletBinding()]
param(
  [string]$OutputDirectory
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)

if ([string]::IsNullOrWhiteSpace($OutputDirectory)) {
  $OutputDirectory = Join-Path (Split-Path -Parent $projectRoot) 'release-packages'
}

$config = Get-Content -LiteralPath (Join-Path $projectRoot 'public\app-config.json') -Raw |
  ConvertFrom-Json
$packageName = "OlivettiVivo_NuovaInterfaccia_$($config.releaseId)"
$stagingPath = Join-Path $OutputDirectory $packageName
$archivePath = "$stagingPath.zip"
$archiveHashPath = "$archivePath.sha256"

if (Test-Path -LiteralPath $stagingPath) {
  throw "La cartella di staging esiste già: $stagingPath"
}

if (Test-Path -LiteralPath $archivePath) {
  throw "L'archivio esiste già: $archivePath"
}

New-Item -ItemType Directory -Path $OutputDirectory -Force | Out-Null
New-Item -ItemType Directory -Path $stagingPath | Out-Null

$items = @(
  '.dockerignore',
  '.gitignore',
  '.nvmrc',
  'README.md',
  'package.json',
  'pnpm-lock.yaml',
  'playwright.config.ts',
  'start-kiosk.ps1',
  'tsconfig.app.json',
  'tsconfig.json',
  'tsconfig.node.json',
  'vite.config.ts',
  'index.html',
  'deploy',
  'dist',
  'docs',
  'public',
  'scripts',
  'src',
  'tests'
)

foreach ($item in $items) {
  $source = Join-Path $projectRoot $item
  if (-not (Test-Path -LiteralPath $source)) {
    throw "Elemento release mancante: $source"
  }
  Copy-Item -LiteralPath $source -Destination $stagingPath -Recurse
}

$manifestPath = Join-Path $stagingPath 'PACKAGE_CONTENTS.txt'
$checksumPath = Join-Path $stagingPath 'SHA256SUMS.txt'

$relativeFiles = @(
  Get-ChildItem -LiteralPath $stagingPath -Recurse -File |
    ForEach-Object {
      $_.FullName.Substring($stagingPath.Length + 1).Replace('\', '/')
    }
  'PACKAGE_CONTENTS.txt'
  'SHA256SUMS.txt'
) | Sort-Object -Unique

$relativeFiles | Set-Content -LiteralPath $manifestPath -Encoding utf8

$checksums = Get-ChildItem -LiteralPath $stagingPath -Recurse -File |
  Where-Object { $_.FullName -ne $checksumPath } |
  Sort-Object FullName |
  ForEach-Object {
    $relative = $_.FullName.Substring($stagingPath.Length + 1).Replace('\', '/')
    $hash = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
    "$hash  $relative"
  }

$checksums | Set-Content -LiteralPath $checksumPath -Encoding ascii

$tar = Get-Command tar.exe -ErrorAction SilentlyContinue
if ($tar) {
  & $tar.Source -a -c -f $archivePath -C $OutputDirectory $packageName
  if ($LASTEXITCODE -ne 0) {
    throw 'Creazione archivio ZIP non riuscita.'
  }
}
else {
  Compress-Archive -LiteralPath $stagingPath -DestinationPath $archivePath -CompressionLevel Optimal
}

$archiveHash = (Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash.ToLowerInvariant()
"$archiveHash  $([System.IO.Path]::GetFileName($archivePath))" |
  Set-Content -LiteralPath $archiveHashPath -Encoding ascii

Write-Host "Cartella: $stagingPath"
Write-Host "Archivio: $archivePath"
Write-Host "Checksum: $archiveHashPath"
