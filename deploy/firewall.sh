#!/bin/bash

set -e

echo "=========================================="
echo "  防火墙配置脚本"
echo "=========================================="
echo ""

echo "[1/3] 检查 firewalld..."
if systemctl is-active --quiet firewalld; then
    echo "  ✓ firewalld 正在运行"
else
    echo "  启动 firewalld..."
    systemctl start firewalld
    systemctl enable firewalld
    echo "  ✓ firewalld 已启动"
fi

echo ""
echo "[2/3] 开放端口..."
firewall-cmd --add-port=80/tcp --permanent
firewall-cmd --add-port=443/tcp --permanent
firewall-cmd --reload
echo "  ✓ 已开放 80, 443 端口"

echo ""
echo "[3/3] 查看已开放端口..."
firewall-cmd --list-ports

echo ""
echo "=========================================="
echo "  防火墙配置完成！"
echo "=========================================="
