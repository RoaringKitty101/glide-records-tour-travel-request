$ErrorActionPreference = 'Stop'

$repositoryRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
Push-Location $repositoryRoot

try {
    npm run build
    if ($LASTEXITCODE -ne 0) {
        throw "ServiceNow SDK build failed with exit code $LASTEXITCODE."
    }
}
finally {
    Pop-Location
}
