# 作业调度演示

将作业调度可视化页面显示在 VS Code 右侧辅助侧栏的本地扩展。此扩展面向本课程设计项目使用，需要同时运行项目根目录中的 `start_demo.py` 演示服务。

## 使用

1. 在 VS Code 中打开完整的“作业调度系统”项目目录。
2. 安装扩展并重新加载 VS Code 窗口。
3. 点击 `scheduler.py` 编辑器右上角的运行三角形。程序启动本地服务后，扩展会自动打开“作业调度演示”侧栏。
4. 停止演示时，在运行程序的 VS Code 终端按 `Ctrl+C`。

扩展每隔约 1.2 秒检查 `http://127.0.0.1:8765/__vscode_health`；检测到演示服务后，侧栏中的网页视图加载 `http://127.0.0.1:8765/demo.html`。它不会把演示页面或作业数据发送到网络。

## 从源码安装

在项目的 `vscode-extension` 目录运行：

```powershell
./install-extension.ps1
```

脚本使用 `@vscode/vsce` 打包扩展，并用本机 VS Code 命令行安装生成的 VSIX。打包发布到 Visual Studio Marketplace 还需要将 `package.json` 的 `publisher` 替换为已注册的 Marketplace 发布者 ID。

## 范围

此仓库只包含 VS Code 扩展。演示服务器、算法实现和 `demo.html` 页面仍由课程设计项目提供，扩展不能单独运行。

## 许可证

MIT，详见 [LICENSE](LICENSE)。
