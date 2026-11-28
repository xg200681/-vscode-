const vscode = require("vscode");
const http = require("http");

const DEMO_URL = "http://127.0.0.1:8765/demo.html";
const HEALTH_URL = "http://127.0.0.1:8765/__vscode_health";

function activate(context) {
  const provider = {
    resolveWebviewView(view) {
      view.webview.options = { enableScripts: true };
      view.webview.html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; frame-src http://127.0.0.1:8765;">
  <style>
    html, body, iframe { width: 100%; height: 100%; margin: 0; border: 0; overflow: hidden; }
    body { background: var(--vscode-sideBar-background); }
  </style>
</head>
<body><iframe title="作业调度可视化演示" src="${DEMO_URL}" allow="scripts"></iframe></body>
</html>`;
    },
  };

  let checking = false;
  let serverAvailable = false;
  const checkServer = () => {
    if (checking) return;
    checking = true;
    const request = http.get(HEALTH_URL, (response) => {
      response.resume();
      const available = response.statusCode === 204;
      if (available && !serverAvailable) {
        vscode.commands.executeCommand("workbench.view.extension.jobSchedulingDemo");
      }
      serverAvailable = available;
      checking = false;
    });
    request.setTimeout(700, () => request.destroy());
    request.on("error", () => {
      serverAvailable = false;
      checking = false;
    });
  };
  const timer = setInterval(checkServer, 1200);
  checkServer();

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider("jobSchedulingDemo.view", provider),
    { dispose: () => clearInterval(timer) },
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
