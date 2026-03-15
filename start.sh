#!/bin/bash

# Deep Mortgage Calculator - 快速启动脚本

echo "🚀 深度房贷计算器 - 快速启动"
echo ""

# 检查 Node.js 版本
echo "📦 检查 Node.js 版本..."
node_version=$(node -v)
echo "✅ Node.js 版本：$node_version"

# 安装依赖
echo ""
echo "📦 安装依赖包..."
npm install

# 复制环境变量文件（如果不存在）
if [ ! -f .env.local ]; then
    echo ""
    echo "⚙️  创建本地环境变量文件..."
    cp .env.example .env.local
    echo "✅ 已创建 .env.local 文件"
    echo "⚠️  请编辑 .env.local 并填入你的 AdSense ID 和其他配置"
fi

# 启动开发服务器
echo ""
echo "🚀 启动开发服务器..."
echo "📱 访问地址：http://localhost:3000"
echo ""
npm run dev
