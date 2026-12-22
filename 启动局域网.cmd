@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0" || exit /b 1
where node >nul 2>nul
if errorlevel 1 (
  echo 请先安装 Node.js 22 或更新版本再启动游戏。
  pause
  exit /b 1
)
node -e "require.resolve('ws')" >nul 2>nul
if errorlevel 1 (
  echo 缺少房间服务依赖。请在游戏目录运行 npm ci 后重试。
  pause
  exit /b 1
)
node serve.mjs --lan
if errorlevel 1 (
  pause
  exit /b 1
)
