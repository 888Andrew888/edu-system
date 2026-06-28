#!/bin/bash

set -e

echo "=========================================="
echo "  Nginx 配置脚本"
echo "=========================================="
echo ""

PROJECT_DIR="/opt/edu-system"

echo "[1/4] 安装 Nginx..."
if command -v nginx &> /dev/null; then
    echo "  ✓ Nginx 已安装: $(nginx -v 2>&1)"
else
    yum install -y nginx
    echo "  ✓ Nginx 安装完成"
fi

echo ""
echo "[2/4] 复制配置文件..."
cp $PROJECT_DIR/deploy/nginx.conf /etc/nginx/conf.d/edu-system.conf
echo "  ✓ 配置文件已复制"

echo ""
echo "[3/4] 测试配置..."
nginx -t
echo "  ✓ 配置测试通过"

echo ""
echo "[4/4] 启动 Nginx..."
systemctl restart nginx
systemctl enable nginx
echo "  ✓ Nginx 已启动并设置开机自启"

echo ""
echo "=========================================="
echo "  Nginx 配置完成！"
echo "=========================================="
echo ""
echo "  访问地址: http://服务器IP"
echo ""
echo "  常用命令："
echo "    systemctl status nginx  - 查看状态"
echo "    systemctl restart nginx - 重启"
echo "    nginx -t                - 测试配置"
echo "=========================================="
