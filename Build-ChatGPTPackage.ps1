$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem

$sourceDirectory = Join-Path $PSScriptRoot 'chatgpt'
$manifest = Get-Content -LiteralPath (Join-Path $sourceDirectory 'plugin.json') -Raw | ConvertFrom-Json
$outputDirectory = Join-Path $PSScriptRoot 'dist'
New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null
$archive = Join-Path $outputDirectory "actotodolist-chatgpt-$($manifest.version).zip"

$temporaryArchive = "$archive.$([Guid]::NewGuid().ToString('N')).tmp"
try {
    $zip = [IO.Compression.ZipFile]::Open($temporaryArchive, [IO.Compression.ZipArchiveMode]::Create)
    try {
        # Keep review notes, credentials and local files outside the upload.
        foreach ($entryPath in @('plugin.json', 'mcp.json', 'assets/acto-icon.png', 'skills/acto-task-planning/SKILL.md')) {
            $file = Get-Item -LiteralPath (Join-Path $sourceDirectory $entryPath)
            if ($file.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw "Unexpected link $entryPath" }
            [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $file.FullName, $entryPath) | Out-Null
        }
    }
    finally {
        $zip.Dispose()
    }
    Move-Item -LiteralPath $temporaryArchive -Destination $archive -Force
    Get-Item -LiteralPath $archive
}
finally {
    if (Test-Path -LiteralPath $temporaryArchive) {
        Remove-Item -LiteralPath $temporaryArchive
    }
}
