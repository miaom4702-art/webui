@echo off
title 画师作品集 - 本地服务器
echo 正在启动服务器...
echo 访问地址: http://localhost:8080
echo 按 Ctrl+C 关闭服务器
echo.
cd /d "C:\Users\ZYQYY\OneDrive\Desktop\webui"
python -m http.server 8080
