param(
  [int]$Port = 4173,
  [switch]$SkipBuild
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$url = "http://127.0.0.1:$Port/#/"

Set-Location -LiteralPath $projectRoot

$pnpm = Get-Command pnpm -ErrorAction SilentlyContinue
if (-not $pnpm) {
  throw 'pnpm non è disponibile. Installare Node.js e pnpm, quindi riprovare.'
}

if (-not $SkipBuild -or -not (Test-Path -LiteralPath (Join-Path $projectRoot 'dist\index.html'))) {
  & $pnpm.Source build
  if ($LASTEXITCODE -ne 0) {
    throw 'La build non è riuscita.'
  }
}

$preview = Start-Process `
  -FilePath $pnpm.Source `
  -ArgumentList @('preview', '--host', '127.0.0.1', '--port', "$Port") `
  -WorkingDirectory $projectRoot `
  -WindowStyle Hidden `
  -PassThru

try {
  $ready = $false
  for ($attempt = 0; $attempt -lt 40; $attempt++) {
    try {
      $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 1
      if ($response.StatusCode -eq 200) {
        $ready = $true
        break
      }
    }
    catch {
      Start-Sleep -Milliseconds 250
    }
  }

  if (-not $ready) {
    throw "Il server locale non risponde su $url"
  }

  $edgeCandidates = @(
    'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Microsoft\Edge\Application\msedge.exe'
  )
  $edge = $edgeCandidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1

  if (-not $edge) {
    throw 'Microsoft Edge non è stato trovato.'
  }

  Start-Process `
    -FilePath $edge `
    -ArgumentList @('--kiosk', $url, '--edge-kiosk-type=fullscreen', '--no-first-run')

  Write-Host "Olivetti Vivo è attivo su $url"
  Read-Host 'Premere Invio per arrestare il server locale'
}
finally {
  if ($preview -and -not $preview.HasExited) {
    Stop-Process -Id $preview.Id
  }
}
