[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$ProjectPath,
    [Parameter(Mandatory = $true)][string]$Voiceover,
    [switch]$PrepareOnly
)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Kit = Join-Path $Root ".local-integrations\ytb-edit-kit"
$Project = Join-Path $Root $ProjectPath
$Voice = (Resolve-Path $Voiceover).Path
$Python = Get-Command python -ErrorAction Stop
$Py = Join-Path $Root ".venv-video-tools\\Scripts\\python.exe"
if (-not (Test-Path $Py)) { $Py = $Python.Source }
if (-not (Test-Path (Join-Path $Kit "tools\edit_kit\new_video.py"))) {
    throw "YTB Edit Kit missing. Run npm run setup:video-stack first."
}
if (-not (Test-Path $Project)) {
    Push-Location $Root
    try { & python (Join-Path $Kit "tools\edit_kit\new_video.py") $ProjectPath; if ($LASTEXITCODE -ne 0) { throw "YTB project creation failed." } }
    finally { Pop-Location }
}
$AudioDir = Join-Path $Project "audio"
New-Item -ItemType Directory -Force -Path $AudioDir | Out-Null
Copy-Item $Voice (Join-Path $AudioDir "voice.mp3") -Force
Push-Location $AudioDir
try {
    & python (Join-Path $Kit "tools\transcribe.py") "voice.mp3"
    if ($LASTEXITCODE -ne 0) { throw "YTB word-level transcription failed." }
    & python (Join-Path $Kit "tools\tighten.py")
    if ($LASTEXITCODE -ne 0) { throw "YTB voiceover tightening failed." }
} finally { Pop-Location }
Push-Location $Root
try {
    $Words = Join-Path $AudioDir "words_tight.json"
    if (Test-Path $Words) {
        & python (Join-Path $Kit "tools\captions.py") $Words (Join-Path $Project "captions")
        if ($LASTEXITCODE -ne 0) { throw "YTB caption/SRT generation failed." }
    } else {
        Write-Warning "words_tight.json was not produced; inspect YTB transcription output before continuing."
    }
    if ($PrepareOnly) {
        Write-Host "Prepared voiceover timing and captions in $Project. Next: author shots.py with Video Shotcraft recipes, then rerun without -PrepareOnly."
        return
    }
    $Shots = Join-Path $Project "shots.py"
    if (-not (Test-Path $Shots)) {
        throw "Missing $Shots. Create shots.py from the storyboard using Video Shotcraft recipes before rendering."
    }
    & python (Join-Path $Kit "tools\edit_kit\build.py") $ProjectPath
    if ($LASTEXITCODE -ne 0) { throw "YTB Edit Kit project build failed." }
    & python (Join-Path $Kit "tools\edit_kit\storyboard.py") $ProjectPath
    if ($LASTEXITCODE -ne 0) { throw "YTB storyboard generation failed." }
    $HyperProject = Join-Path $Project "project"
    if (-not (Test-Path (Join-Path $HyperProject "index.html"))) {
        throw "YTB did not create a HyperFrames project at $HyperProject."
    }
    Push-Location $HyperProject
    try {
        & npx --yes hyperframes check
        if ($LASTEXITCODE -ne 0) { throw "HyperFrames checks failed." }
        $Out = Join-Path $Project "renders"
        New-Item -ItemType Directory -Force -Path $Out | Out-Null
        & npx --yes hyperframes render --output (Join-Path $Out "final.mp4") --fps 60 --quality high
        if ($LASTEXITCODE -ne 0) { throw "HyperFrames render failed." }
    } finally { Pop-Location }
    Write-Host "Rendered: $(Join-Path $Project 'renders\final.mp4')"
} finally { Pop-Location }
