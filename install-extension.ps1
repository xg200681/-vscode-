$ErrorActionPreference = "Stop"

$project = Split-Path $PSScriptRoot -Parent
$vsix = Join-Path $project "job-scheduling-demo.vsix"
$code = Join-Path $env:LOCALAPPDATA "Programs\Microsoft VS Code\bin\code.cmd"

Push-Location $PSScriptRoot
try {
    npx --yes @vscode/vsce package --no-dependencies --out $vsix
    if ($LASTEXITCODE -ne 0) { throw "VS Code 扩展打包失败。" }
}
finally {
    Pop-Location
}

if (-not (Test-Path $code)) { throw "找不到 VS Code 命令行工具：$code" }
& $code --install-extension $vsix --force
if ($LASTEXITCODE -ne 0) { throw "VS Code 扩展安装失败。" }

Write-Output "已安装作业调度演示扩展。"
Write-Output "请在 VS Code 执行 Developer: Reload Window，然后运行 scheduler.py。"
