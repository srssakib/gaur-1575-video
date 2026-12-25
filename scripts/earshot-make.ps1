[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$Prompt,

    [Parameter(Mandatory = $true)]
    [string]$Output
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Earshot = Join-Path $Root ".venv-video-tools\Scripts\earshot.exe"

if (-not (Test-Path $Earshot)) {
    $Command = Get-Command "earshot" -ErrorAction SilentlyContinue
    if (-not $Command) {
        throw "Earshot is not installed. Run scripts/install-video-stack.ps1 first."
    }
    $Earshot = $Command.Source
}

$OutputPath = Join-Path $Root $Output
$OutputDirectory = Split-Path -Parent $OutputPath
New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null

& $Earshot make $Prompt -o $OutputPath
if ($LASTEXITCODE -ne 0) {
    throw "Earshot failed to generate the requested sound."
}
Write-Host "Created: $OutputPath"
