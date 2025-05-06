Write-Host "Starting Expo..."
Set-Location $PSScriptRoot
$env:NODE_OPTIONS = "--no-warnings --experimental-specifier-resolution=node"
& "$PSScriptRoot\node_modules\.bin\expo.cmd" start