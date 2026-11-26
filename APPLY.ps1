param([switch]$VerifyBuild)
$ErrorActionPreference = 'Stop'

function Invoke-Checked {
  param([Parameter(Mandatory = $true)][string]$File, [Parameter(Mandatory = $true)][string[]]$CliArgs)
  & $File @CliArgs
  if ($LASTEXITCODE -ne 0) {
    throw "$File $($CliArgs -join ' ') failed with exit code $LASTEXITCODE. Nothing was pushed."
  }
}

Write-Host "QuickFix GitHub upload" -ForegroundColor Cyan
Write-Host "Working directory: $((Get-Location).Path)"

if (-not (Test-Path -LiteralPath '.git')) {
  throw 'This folder is not the existing Git repository. Extract the update ZIP into C:\Users\SUDHA\Downloads\quickfix-vercel, then run APPLY.ps1 from that folder.'
}

$remoteOutput = & git remote get-url origin 2>$null
$remoteExitCode = $LASTEXITCODE
$remote = (@($remoteOutput) -join '').Trim()
$allowedRemotes = @(
  'https://github.com/sudhanshuc613/quickfix-app.git',
  'https://github.com/sudhanshuc613/quickfix-app',
  'git@github.com:sudhanshuc613/quickfix-app.git',
  'ssh://git@github.com/sudhanshuc613/quickfix-app.git'
)
if ($remoteExitCode -ne 0 -or $allowedRemotes -notcontains $remote.TrimEnd('/')) {
  throw "origin is not sudhanshuc613/quickfix-app (found: $remote). Stopped to avoid pushing to the wrong repository."
}

$branch = (& git branch --show-current).Trim()
if ($LASTEXITCODE -ne 0 -or $branch -ne 'main') {
  throw "Expected the production branch 'main'; current branch is '$branch'. Stopped without pushing."
}

# Never stage real environment files. The ZIP contains only the safe .env.example template.
foreach ($secretFile in @('.env', '.env.local', '.env.production', '.env.production.local', '.env.development.local')) {
  if (Test-Path -LiteralPath $secretFile) {
    & git check-ignore --quiet -- $secretFile
    if ($LASTEXITCODE -ne 0) {
      throw "$secretFile is not ignored by Git. Add it to .gitignore before continuing; no push was made."
    }
    & git ls-files --error-unmatch -- $secretFile 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) {
      throw "$secretFile is already tracked by Git. Remove it from tracking and rotate any exposed secrets before continuing."
    }
  }
}

if ($VerifyBuild) {
  $nodeVersion = (& node -p 'process.versions.node').Trim()
  if ($LASTEXITCODE -ne 0 -or [version]$nodeVersion -lt [version]'22.0.0') {
    throw "Node.js 22 or newer is required for local checks. Current version: $nodeVersion."
  }
  Write-Host "`nOptional verification requested: installing and building locally..." -ForegroundColor Yellow
  Invoke-Checked 'npm' @('ci')
  Invoke-Checked 'npm' @('run', 'typecheck')
  Invoke-Checked 'npm' @('run', 'build')
} else {
  Write-Host "`nSkipping local npm install/build; Vercel will build after push." -ForegroundColor DarkGray
}

$changes = @(& git status --short)
if ($LASTEXITCODE -ne 0) { throw 'Could not read Git status. Nothing was pushed.' }
if ($changes.Count -eq 0) { throw 'No source changes found. Nothing was pushed.' }
Write-Host "`nFiles that will be included:" -ForegroundColor Yellow
$changes | ForEach-Object { Write-Host $_ }

$approval = Read-Host "Type YES to commit and push to main (this may trigger Vercel production deployment)"
if ($approval -cne 'YES') { throw 'Stopped by user. No commit or push was made.' }

Invoke-Checked 'git' @('add', '.')
$staged = @(& git diff --cached --name-only)
$unexpectedEnv = @($staged | Where-Object { $_ -match '(^|/)\.env($|\.)' -and $_ -ne '.env.example' })
if ($unexpectedEnv.Count -gt 0) {
  & git reset -- $unexpectedEnv | Out-Null
  throw "Secret-like environment file(s) were staged: $($unexpectedEnv -join ', '). They were unstaged; inspect Git status. No commit or push was made."
}
if ($staged.Count -eq 0) { throw 'No staged changes found. Nothing was committed or pushed.' }

Invoke-Checked 'git' @('commit', '-m', 'Update QuickFix Patna website')
Invoke-Checked 'git' @('push', 'origin', 'main')
Write-Host "`nPush complete. Vercel should start a deployment if main is connected to Production." -ForegroundColor Green
