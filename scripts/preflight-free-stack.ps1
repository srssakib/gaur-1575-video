$ErrorActionPreference = "Continue"
$commands = @("kdenlive", "blender", "audacity", "gimp", "ffmpeg", "ffprobe", "mediainfo", "python")
$missing = @()
foreach ($name in $commands) {
  $c = Get-Command $name -ErrorAction SilentlyContinue
  if ($c) { Write-Host "[OK] $name -> $($c.Source)" -ForegroundColor Green }
  else { Write-Host "[MISSING] $name" -ForegroundColor Yellow; $missing += $name }
}
if ($missing.Count -gt 0) {
  Write-Host "Some applications may be installed but not on PATH. Check Start Menu and FREE_DOCUMENTARY_STACK.md."
  exit 1
}
Write-Host "All command-line checks passed."
