$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
Push-Location -LiteralPath $projectRoot
try {
    & node scripts/validate.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Scaffold validation failed.' }
    & node scripts/package.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Package staging failed.' }
    $manifest = Get-Content -Raw -LiteralPath 'module.json' | ConvertFrom-Json
    $packagePath = Join-Path $projectRoot "dist/$($manifest.id)"
    $archivePath = Join-Path $projectRoot "dist/$($manifest.id).zip"
    Compress-Archive -Path (Join-Path $packagePath '*') -DestinationPath $archivePath -Force
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $archive = [System.IO.Compression.ZipFile]::OpenRead($archivePath)
    try {
        $expectedFiles = Get-Content -Raw -LiteralPath 'release-files.json' | ConvertFrom-Json
        $actualFiles = @($archive.Entries | Where-Object { -not $_.FullName.EndsWith('/') } | ForEach-Object { $_.FullName.Replace('\', '/') })
        if (Compare-Object $expectedFiles $actualFiles) { throw 'Archive does not match the release allowlist.' }
        foreach ($entry in $archive.Entries) {
            if ($entry.FullName.EndsWith('/')) { continue }
            $entryStream = $entry.Open()
            $hashAlgorithm = [System.Security.Cryptography.SHA256]::Create()
            try {
                $archiveHash = [BitConverter]::ToString($hashAlgorithm.ComputeHash($entryStream)).Replace('-', '')
                $sourceBytes = [System.IO.File]::ReadAllBytes((Join-Path $packagePath $entry.FullName))
                $sourceHash = [BitConverter]::ToString($hashAlgorithm.ComputeHash($sourceBytes)).Replace('-', '')
                if ($archiveHash -ne $sourceHash) { throw "Archive content differs: $($entry.FullName)" }
            } finally {
                $entryStream.Dispose()
                $hashAlgorithm.Dispose()
            }
        }
    } finally {
        $archive.Dispose()
    }
    Write-Output "Created development archive: $archivePath"
} finally {
    Pop-Location
}
