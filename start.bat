@echo off
chcp 65001 >nul

:: Deep Mortgage Calculator - Windows 快速启动脚本

echo.
echo 🚀 深度房贷计算器 - 快速启动
echo.

:: 检查 Node.js 版本
echo 📦 检查 Node.js 版本...
node -v
echo.

:: 安装依赖
echo 📦 安装依赖包...
call npm install
echo.

:: 复制环境变量文件（如果不存在）
if not exist .env.local (
    echo ⚙️  创建本地环境变量文件...
    copy .env.example .env.local
    echo ✅ 已创建 .env.local 文件
    echo ⚠️  请编辑 .env.local 并填入你的 AdSense ID 和其他配置
    echo.
)

:: 启动开发服务器
echo 🚀 启动开发服务器...
echo 📱 访问地址：http://localhost:3000
echo.
echo 按 Ctrl+C 停止服务器
echo.
call npm run dev
