[CmdletBinding()]
param(
    [switch]$SkipPythonAudio
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Vendor = Join-Path $Root ".local-integrations"

function Require-Command([string]$Name, [string]$Hint) {
    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "$Name is required. $Hint"
    }
}

function Clone-Sparse([string]$Url, [string]$Folder, [string[]]$Paths) {
    $Destination = Join-Path $Vendor $Folder
    if (-not (Test-Path (Join-Path $Destination ".git"))) {
        if (Test-Path $Destination) { Remove-Item $Destination -Recurse -Force }
        git clone --depth 1 --filter=blob:none --sparse $Url $Destination
        if ($LASTEXITCODE -ne 0) { throw "Git clone failed: $Url" }
    } else {
        git -C $Destination pull --ff-only
        if ($LASTEXITCODE -ne 0) { throw "Git update failed: $Folder" }
    }
    git -C $Destination sparse-checkout set @Paths
    if ($LASTEXITCODE -ne 0) { throw "Sparse checkout failed: $Folder" }
    return $Destination
}

function Copy-SkillFolder([string]$Source, [string]$Destination) {
    if (Test-Path $Source) {
        New-Item -ItemType Directory -Force -Path $Destination | Out-Null
        Get-ChildItem -Force $Source | ForEach-Object {
            Copy-Item $_.FullName -Destination $Destination -Recurse -Force
        }
    }
}

Require-Command "git" "Install Git for Windows first."
Require-Command "node" "Install Node.js 22.19 or newer."
Require-Command "npm" "Install Node.js with npm."
Require-Command "python" "Install Python 3.10 or newer."
Require-Command "ffmpeg" "Install FFmpeg and add it to PATH."

$NodeVersion = [version](node -p "process.versions.node")
if ($NodeVersion -lt [version]"22.19.0") {
    throw "HyperFrames requires Node.js 22.19+. Current version: $NodeVersion"
}
$PythonVersion = [version](python -c "import platform; print(platform.python_version())")
if ($PythonVersion -lt [version]"3.10.0") {
    throw "Python 3.10+ is required. Current version: $PythonVersion"
}

New-Item -ItemType Directory -Force -Path $Vendor | Out-Null
Push-Location $Root
try {
    Write-Host "[1/5] Fetching YTB Edit Kit (skills and editing tools)..."
    $Ytb = Clone-Sparse "https://github.com/Mohcen56/ytb-edit-kit.git" "ytb-edit-kit" @(".agents/skills", ".claude/skills", "tools")

    Write-Host "[2/5] Fetching Video Shotcraft (shot recipes and reference implementations)..."
    $Shotcraft = Clone-Sparse "https://github.com/Vincentwei1021/video-shotcraft.git" "video-shotcraft" @(
        "references/shots", "references/sequences", "demos/camera", "demos/data",
        "demos/effects", "demos/interaction", "demos/opening", "demos/outro",
        "demos/rhythm", "demos/transition", "demos/typography", "demos/ui-entrance",
        "assets/lib"
    )

    Write-Host "[3/7] Fetching HyperFrames agent skills..."
    $HyperFrames = Clone-Sparse "https://github.com/heygen-com/hyperframes.git" "hyperframes" @(".agents/skills", ".claude/skills")

    Write-Host "[4/7] Fetching official GSAP agent skills..."
    $GsapSkills = Clone-Sparse "https://github.com/greensock/gsap-skills.git" "gsap-skills" @("skills")

    Write-Host "[5/7] Fetching Earshot agent skill..."
    $Earshot = Clone-Sparse "https://github.com/Leonxlnx/earshot.git" "earshot" @("skills/earshot")

    Write-Host "[6/7] Installing Node dependencies (GSAP + HyperFrames CLI)..."
    npm install
    if ($LASTEXITCODE -ne 0) { throw "npm install failed." }

    if (-not $SkipPythonAudio) {
        Write-Host "[7/7] Creating isolated Python environment and installing CPU audio tools..."
        $Venv = Join-Path $Root ".venv-video-tools"
        if (-not (Test-Path (Join-Path $Venv "Scripts/python.exe"))) {
            python -m venv $Venv
            if ($LASTEXITCODE -ne 0) { throw "Could not create Python virtual environment." }
        }
        $Py = Join-Path $Venv "Scripts/python.exe"
        & $Py -m pip install --upgrade pip
        & $Py -m pip install --no-cache-dir -r (Join-Path $Ytb "requirements.txt")
        if ($LASTEXITCODE -ne 0) { throw "YTB Edit Kit Python dependencies failed." }
        & $Py -m pip install --no-cache-dir "earshot @ git+https://github.com/Leonxlnx/earshot"
        if ($LASTEXITCODE -ne 0) { throw "Earshot installation failed." }
    } else {
        Write-Host "Skipping Python transcription and Earshot installation as requested."
    }

    Write-Host "Installing agent skills into this repository..."
    $AgentSkills = Join-Path $Root ".agents/skills"
    $ClaudeSkills = Join-Path $Root ".claude/skills"
    Copy-SkillFolder (Join-Path $Ytb ".agents/skills") $AgentSkills
    Copy-SkillFolder (Join-Path $HyperFrames ".agents/skills") $AgentSkills
    Copy-SkillFolder (Join-Path $Ytb ".claude/skills") $ClaudeSkills
    Copy-SkillFolder (Join-Path $HyperFrames ".claude/skills") $ClaudeSkills
    Copy-SkillFolder (Join-Path $GsapSkills "skills") $AgentSkills
    Copy-SkillFolder (Join-Path $GsapSkills "skills") $ClaudeSkills
    Copy-SkillFolder (Join-Path $Earshot "skills") $AgentSkills
    Copy-SkillFolder (Join-Path $Earshot "skills") $ClaudeSkills

    $ShotSkill = Join-Path $AgentSkills "video-shotcraft"
    New-Item -ItemType Directory -Force -Path $ShotSkill | Out-Null
    Copy-Item (Join-Path $Shotcraft "SKILL.md") (Join-Path $ShotSkill "SKILL.md") -Force
    Copy-Item (Join-Path $Shotcraft "references") (Join-Path $ShotSkill "references") -Recurse -Force
    Copy-Item (Join-Path $Shotcraft "demos") (Join-Path $ShotSkill "demos") -Recurse -Force
    Copy-Item (Join-Path $Shotcraft "assets/lib") (Join-Path $ShotSkill "assets/lib") -Recurse -Force

    $ClaudeShotSkill = Join-Path $ClaudeSkills "video-shotcraft"
    New-Item -ItemType Directory -Force -Path $ClaudeShotSkill | Out-Null
    Copy-Item (Join-Path $Shotcraft "SKILL.md") (Join-Path $ClaudeShotSkill "SKILL.md") -Force
    Copy-Item (Join-Path $Shotcraft "references") (Join-Path $ClaudeShotSkill "references") -Recurse -Force
    Copy-Item (Join-Path $Shotcraft "demos") (Join-Path $ClaudeShotSkill "demos") -Recurse -Force
    Copy-Item (Join-Path $Shotcraft "assets/lib") (Join-Path $ClaudeShotSkill "assets/lib") -Recurse -Force

    Write-Host ""
    Write-Host "Video stack installed. Remotion remains the primary renderer."
    Write-Host "HyperFrames CLI: npx hyperframes --help"
    if (-not $SkipPythonAudio) {
        Write-Host "Earshot: .\.venv-video-tools\Scripts\earshot.exe doctor"
    }
} finally {
    Pop-Location
}
