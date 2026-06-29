#!/bin/bash

set -e

echo "=========================================="
echo "  教育管理系统 - 一键更新脚本"
echo "=========================================="
echo ""

PROJECT_DIR="/opt/edu-system"

echo "[1/5] 拉取最新代码..."
cd $PROJECT_DIR
git pull origin master
echo "  ✓ 代码拉取完成"

echo ""
echo "[2/5] 重新构建前端..."
npm run build
echo "  ✓ 前端构建完成"

echo ""
echo "[3/5] 重新构建后端..."
cd server
npm run build
echo "  ✓ 后端构建完成"

echo ""
echo "[4/5] 重启服务..."
pm2 restart edu-api
echo "  ✓ 服务已重启"

echo ""
echo "[5/5] 查看服务状态..."
pm2 status

echo ""
echo "=========================================="
echo "  更新完成！"
echo "=========================================="
