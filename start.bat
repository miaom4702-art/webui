@echo off
title 画师作品集 - 本地服务器
cd /d "C:\Users\ZYQYY\OneDrive\Desktop\webui"

echo 正在启动本地服务器...
start "SSH 隧道" cmd /c "ssh -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 -R 80:127.0.0.1:8080 nokey@localhost.run & pause"

echo 访问地址: http://localhost:8080
echo 外网地址: (查看 SSH 隧道窗口中的 https://xxx.lhr.life)
echo 按 Ctrl+C 关闭服务器
echo.
python -m http.server 8080
