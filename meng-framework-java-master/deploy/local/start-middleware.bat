@echo off
chcp 65001 >nul
echo ==================================================
echo 正在启动本地中间件：Nacos + RabbitMQ
echo ==================================================

set "ERLANG_HOME=E:\middleware\erlang"
set "RABBITMQ_NODENAME=rabbit@localhost"

echo [1/2] 启动 Nacos (http://127.0.0.1:8848/nacos) ...
start "Nacos-2.2.3" /D "E:\middleware\nacos\bin" cmd /k "startup.cmd -m standalone"

echo [2/2] 启动 RabbitMQ (http://127.0.0.1:15672  guest/guest) ...
start "" /B "E:\middleware\erlang\erts-14.2.5\bin\epmd.exe" -daemon
start "RabbitMQ-3.13.7" /D "E:\middleware\rabbitmq_server-3.13.7\sbin" cmd /k "set ERLANG_HOME=E:\middleware\erlang&& set RABBITMQ_NODENAME=rabbit@localhost&& rabbitmq-plugins.bat enable rabbitmq_management --offline && rabbitmq-server.bat"

echo.
echo 已弹出两个后台窗口（Nacos 和 RabbitMQ），请保持它们运行不要关闭！
echo 等待约 15 秒 RabbitMQ 启动完毕后，打开 http://127.0.0.1:15672 (guest/guest)，
echo 在 Queues 页面新建名为 testQueue 的队列（只需建一次）。
pause
