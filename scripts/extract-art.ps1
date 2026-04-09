Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$workspace = Split-Path -Parent $PSScriptRoot
$sourceDir = Join-Path $workspace "assets\source"
$artDir = Join-Path $workspace "assets\art"

New-Item -ItemType Directory -Path $sourceDir -Force | Out-Null
New-Item -ItemType Directory -Path $artDir -Force | Out-Null

$screenshots = @{
    "s1" = "C:\Users\NoBody\Downloads\WhatsApp Unknown 2026-04-01 at 9.08.46 PM\WhatsApp Image 2026-04-01 at 9.08.05 PM (1).jpeg"
    "s2" = "C:\Users\NoBody\Downloads\WhatsApp Unknown 2026-04-01 at 9.08.46 PM\WhatsApp Image 2026-04-01 at 9.08.05 PM (2).jpeg"
    "s3" = "C:\Users\NoBody\Downloads\WhatsApp Unknown 2026-04-01 at 9.08.46 PM\WhatsApp Image 2026-04-01 at 9.08.05 PM.jpeg"
}

foreach ($entry in $screenshots.GetEnumerator()) {
    Copy-Item -LiteralPath $entry.Value -Destination (Join-Path $sourceDir ([System.IO.Path]::GetFileName($entry.Value))) -Force
}

$crops = @(
    @{ Name = "neon-howl";       Source = "s1"; X = 252; Y = 356; Size = 228 }
    @{ Name = "graphite-smile";  Source = "s1"; X = 252; Y = 604; Size = 228 }
    @{ Name = "tattoo-dream";    Source = "s1"; X = 498; Y = 604; Size = 228 }
    @{ Name = "moody-portrait";  Source = "s1"; X = 252; Y = 850; Size = 228 }
    @{ Name = "sacred-triptych"; Source = "s1"; X = 498; Y = 850; Size = 228 }
    @{ Name = "western-study";   Source = "s1"; X = 8;   Y = 1096; Size = 228 }
    @{ Name = "madonna-gold";    Source = "s1"; X = 252; Y = 1096; Size = 228 }
    @{ Name = "mask-ritual";     Source = "s2"; X = 498; Y = 356; Size = 228 }
    @{ Name = "grogu-study";     Source = "s2"; X = 498; Y = 604; Size = 228 }
    @{ Name = "prism-tiger";     Source = "s2"; X = 498; Y = 850; Size = 228 }
    @{ Name = "lion-charcoal";   Source = "s3"; X = 8;   Y = 604; Size = 228 }
    @{ Name = "justice-study";   Source = "s3"; X = 252; Y = 604; Size = 228 }
    @{ Name = "pigment-storm";   Source = "s3"; X = 498; Y = 604; Size = 228 }
    @{ Name = "prism-abstract";  Source = "s3"; X = 8;   Y = 850; Size = 228 }
)

$cache = @{}

function Get-Bitmap {
    param([string]$Path)

    if (-not $cache.ContainsKey($Path)) {
        $cache[$Path] = [System.Drawing.Bitmap]::new($Path)
    }

    return $cache[$Path]
}

foreach ($crop in $crops) {
    $bitmap = Get-Bitmap -Path $screenshots[$crop.Source]
    $rect = [System.Drawing.Rectangle]::new($crop.X, $crop.Y, $crop.Size, $crop.Size)
    $output = [System.Drawing.Bitmap]::new(720, 720)
    $graphics = [System.Drawing.Graphics]::FromImage($output)

    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.DrawImage($bitmap, [System.Drawing.Rectangle]::new(0, 0, 720, 720), $rect, [System.Drawing.GraphicsUnit]::Pixel)

    $graphics.Dispose()
    $targetPath = Join-Path $artDir ($crop.Name + ".png")
    $output.Save($targetPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $output.Dispose()

    Write-Output ("Created " + $targetPath)
}

foreach ($image in $cache.Values) {
    $image.Dispose()
}
