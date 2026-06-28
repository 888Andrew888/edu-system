#!/bin/bash

set -e

echo "=========================================="
echo "  教育管理系统 - 一键部署脚本"
echo "  系统: OpenCloudOS / CentOS"
echo "=========================================="
echo ""

PROJECT_DIR="/opt/edu-system"
NODE_VERSION="20"

echo "[1/7] 检查系统环境..."
if command -v node &> /dev/null; then
    echo "  ✓ Node.js 已安装: $(node --version)"
else
    echo "  ✗ Node.js 未安装，开始安装..."
    curl -fsSL https://rpm.nodesource.com/setup_${NODE_VERSION}.x | bash -
    yum install -y nodejs
    echo "  ✓ Node.js 安装完成: $(node --version)"
fi

if command -v npm &> /dev/null; then
    echo "  ✓ npm 已安装: $(npm --version)"
fi

echo ""
echo "[2/7] 安装 PM2 进程管理器..."
if command -v pm2 &> /dev/null; then
    echo "  ✓ PM2 已安装: $(pm2 --version)"
else
    npm install -g pm2
    echo "  ✓ PM2 安装完成"
fi

echo ""
echo "[3/7] 创建项目目录..."
mkdir -p $PROJECT_DIR
echo "  ✓ 项目目录: $PROJECT_DIR"

echo ""
echo "=========================================="
echo "  请将项目文件上传到 $PROJECT_DIR 目录"
echo "  然后重新运行此脚本继续部署"
echo "=========================================="
echo ""

if [ ! -f "$PROJECT_DIR/package.json" ]; then
    echo "  未检测到项目文件，请先上传项目文件"
    echo ""
    echo "  上传方式："
    echo "  1. SCP: scp -r ./app/* user@server-ip:$PROJECT_DIR/"
    echo "  2. Git: cd $PROJECT_DIR && git clone <仓库地址> ."
    echo ""
    exit 1
fi

echo ""
echo "[4/7] 安装前端依赖并构建..."
cd $PROJECT_DIR
npm install
npm run build
echo "  ✓ 前端构建完成"

echo ""
echo "[5/7] 安装后端依赖并构建..."
cd $PROJECT_DIR/server
npm install
npm run build
echo "  ✓ 后端构建完成"

echo ""
echo "[6/7] 初始化数据库..."
if [ ! -f "$PROJECT_DIR/server/database.sqlite" ]; then
    cd $PROJECT_DIR/server
    npm run init
    echo "  ✓ 数据库初始化完成"
else
    echo "  ✓ 数据库已存在，跳过初始化"
fi

echo ""
echo "[7/7] 启动服务..."
cd $PROJECT_DIR/server
pm2 delete edu-api 2>/dev/null || true
pm2 start dist/index.js --name edu-api
pm2 save
echo "  ✓ 服务已启动"

echo ""
echo "=========================================="
echo "  部署完成！"
echo "=========================================="
echo ""
echo "  后端API: http://localhost:3000"
echo ""
echo "  常用命令："
echo "    pm2 status       - 查看服务状态"
echo "    pm2 logs edu-api - 查看服务日志"
echo "    pm2 restart edu-api - 重启服务"
echo "    pm2 stop edu-api - 停止服务"
echo ""
echo "  如需配置域名访问，请继续配置Nginx"
echo "=========================================="
