$ErrorActionPreference = "Continue"
Write-Host "Peculiar Artefact - Free Documentary Stack setup" -ForegroundColor Cyan
if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
  Write-Warning "winget was not found. Install apps manually using FREE_DOCUMENTARY_STACK.md."
  exit 1
}
$packages = @(
  @{ Id = "KDE.Kdenlive"; Name = "Kdenlive" },
  @{ Id = "BlenderFoundation.Blender"; Name = "Blender" },
  @{ Id = "Audacity.Audacity"; Name = "Audacity" },
  @{ Id = "GIMP.GIMP"; Name = "GIMP" },
  @{ Id = "MediaArea.MediaInfo.GUI"; Name = "MediaInfo" }
)
foreach ($p in $packages) {
  Write-Host "Installing/checking $($p.Name)..."
  winget install --id $p.Id --exact --accept-package-agreements --accept-source-agreements
  if ($LASTEXITCODE -ne 0) { Write-Warning "$($p.Name) was not installed automatically. Use its official download link in FREE_DOCUMENTARY_STACK.md." }
}
Write-Host "Checking Python and FFmpeg..."
foreach ($cmd in @("python", "ffmpeg", "ffprobe")) {
  if (Get-Command $cmd -ErrorAction SilentlyContinue) { Write-Host "$cmd : available" -ForegroundColor Green }
  else { Write-Warning "$cmd : not found; install from the official links in FREE_DOCUMENTARY_STACK.md" }
}
Write-Host "Setup pass finished. Restart PowerShell and run scripts/preflight-free-stack.ps1."
