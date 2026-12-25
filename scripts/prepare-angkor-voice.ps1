[CmdletBinding()]
param(
    [string]$ScriptPath = "content/angkor-wat/ANGKOR_WAT_FULL_49MIN_SCRIPT.md",
    [string]$Voice = "en-US-ChristopherNeural",
    [string]$OutputPath = "public/angkor/narration.mp3"
)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Py = Join-Path $Root ".venv-video-tools\Scripts\python.exe"
if (-not (Test-Path $Py)) { $Py = (Get-Command python -ErrorAction Stop).Source }
$Source = Join-Path $Root $ScriptPath
$TextOut = Join-Path $Root "content/angkor-wat/narration-clean.txt"
$Output = Join-Path $Root $OutputPath
if (-not (Test-Path $Source)) { throw "Angkor script not found: $Source" }
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $Output) | Out-Null
& $Py (Join-Path $PSScriptRoot "markdown_to_narration.py") $Source $TextOut
if ($LASTEXITCODE -ne 0) { throw "Could not extract spoken narration from Markdown." }
& $Py -m edge_tts --voice $Voice --rate=-4% --pitch=-2Hz --file $TextOut --write-media $Output
if ($LASTEXITCODE -ne 0) { throw "Edge TTS voice generation failed. Check internet connectivity and the selected voice." }
$Duration = [double](& ffprobe -v error -show_entries format=duration -of csv=p=0 $Output)
$Words = (Get-Content $TextOut -Raw).Split([char[]]@(' ', "`n", "`r"), [StringSplitOptions]::RemoveEmptyEntries).Count
$Minutes = $Duration / 60
$Wpm = [math]::Round($Words / $Minutes, 1)
Write-Host ("Created narration: {0}" -f $Output)
Write-Host ("Duration: {0:N1} minutes | Words: {1} | Effective pace: {2} WPM" -f $Minutes, $Words, $Wpm)
if ($Minutes -lt 40 -or $Minutes -gt 55) {
    Write-Warning "Generated voiceover is outside the 40–55 minute target window. Do not stretch it aggressively; review script pacing and scene holds."
}
