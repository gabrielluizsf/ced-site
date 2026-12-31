# Installs Ced for your user (Windows, no administrator rights).
#   irm https://YOUR-SITE/install.ps1 | iex
# Optional variables:
#   $env:CED_VERSION = 'v0.1.0'   version (default: the latest)
#   $env:CED_REPO = 'owner/ced'   GitHub repository
#   $env:CED_BASE_URL = '...'     folder with the release files (mirror or testing)
# ASCII only on purpose: PowerShell 5.1 may read the file in the wrong encoding.

# Everything lives in a function: if the script download is cut short, nothing runs.
function Install-Ced {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'
  $defaultRepo = 'gabrielluizsf/ced'   # owner/repository on GitHub

  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  if (-not [Environment]::Is64BitOperatingSystem) { throw 'Ced needs 64-bit Windows.' }
  $asset = 'ced-windows-x86_64.zip'

  if ($env:CED_BASE_URL) { $base = $env:CED_BASE_URL }
  else {
    $repo = if ($env:CED_REPO) { $env:CED_REPO } else { $defaultRepo }
    if (-not $repo) { throw "Repository not set; define `$env:CED_REPO = 'owner/ced'." }
    if ($env:CED_VERSION) { $base = "https://github.com/$repo/releases/download/$($env:CED_VERSION)" }
    else { $base = "https://github.com/$repo/releases/latest/download" }
  }

  $tmp = Join-Path ([IO.Path]::GetTempPath()) ('ced-' + [Guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Path $tmp | Out-Null
  try {
    $zip = Join-Path $tmp $asset
    $sums = Join-Path $tmp 'SHA256SUMS'
    Write-Host 'Downloading Ced...'
    Invoke-WebRequest -UseBasicParsing -Uri "$base/$asset" -OutFile $zip
    Invoke-WebRequest -UseBasicParsing -Uri "$base/SHA256SUMS" -OutFile $sums

    $want = $null
    foreach ($line in Get-Content -LiteralPath $sums) {
      $parts = $line.Trim() -split '\s+\*?', 2
      if ($parts.Count -eq 2 -and $parts[1] -eq $asset) { $want = $parts[0] }
    }
    if (-not $want) { throw "SHA256SUMS does not list $asset." }
    $got = (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash
    if ($got -ne $want) { throw 'The downloaded file does not match SHA256SUMS; nothing was installed.' }

    Expand-Archive -LiteralPath $zip -DestinationPath $tmp -Force
    # ced.exe is a windowed program: without -Wait, PowerShell does not wait for it to finish
    $p = Start-Process -FilePath (Join-Path $tmp 'ced.exe') -ArgumentList '--install' -Wait -PassThru -NoNewWindow
    if ($p.ExitCode -ne 0) { throw "Installation failed (code $($p.ExitCode)). If Ced is open, close it and try again." }
    Write-Host 'Done: look for "Ced" in the Start Menu.'
  } finally {
    Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
  }
}

Install-Ced
