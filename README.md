# 作业调度演示

一个轻量级 VS Code 扩展：在右侧辅助侧栏中打开作业调度可视化页面，方便在编写或讲解代码时查看调度过程与结果。

## 功能

- 在 VS Code 右侧辅助侧栏内展示可视化页面。
- 自动检测本机演示服务；服务启动后自动切换到扩展视图。
- 将当前算法的甘特图、作业明细和统计结果呈现在同一页面中。
- 仅访问本机 `127.0.0.1:8765`，不向远端发送页面或作业数据。

## 使用

1. 按下方“从源码安装”步骤安装扩展，并重新加载 VS Code 窗口。
2. 启动提供本地演示页面的程序。服务需在 `http://127.0.0.1:8765` 提供 `/__vscode_health` 健康检查、`/__vscode_open` 重开通知、`/__vscode_open_request` 通知读取接口和 `/demo.html` 页面。
3. 扩展检测到服务后会自动打开右侧“作业调度演示”视图。结束演示时，按服务程序的提示停止它。

如果视图没有出现，可在 VS Code 中执行 `Developer: Reload Window`，并确认本地演示服务已启动且端口为 `8765`。

## 从源码安装

在扩展源码目录运行：

```powershell
./install-extension.ps1
```

该脚本会在当前扩展源码目录生成 `job-scheduling-demo.vsix` 并安装到 VS Code。

## 发布

仓库提供 GitHub Actions 手动发布流程。发布前，需在 Visual Studio Marketplace 的 publisher 设置中为此仓库和 `.github/workflows/publish.yml` 配置可信发布者。配置完成后，在 GitHub Actions 页面手动运行 `Publish Extension`；工作流通过 OIDC 获取发布凭据，不需要把个人访问令牌保存到仓库。

## 许可证

MIT，详见 [LICENSE](LICENSE)。
