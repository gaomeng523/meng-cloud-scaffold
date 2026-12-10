# 本地环境启动指南（Windows）

所有中间件都跑在本机 `127.0.0.1`，环境名为 `dev`。

| 组件 | 地址 | 账号 / 密码 | 说明 |
|---|---|---|---|
| JDK | `E:\jdk` | - | 17.0.9，已就绪 |
| MySQL 8.0.46 | 127.0.0.1:**3307** | root / 118523 | 已安装（注意：3306 是你的 MySQL 5.7，本项目不用它） |
| Redis | 127.0.0.1:6379 | 无密码 | 已安装（C:\Program Files\Redis） |
| Nacos 2.2.3 | 127.0.0.1:8848 | 本地关闭鉴权 | **✅ 已安装到 `E:\middleware\nacos`** |
| Erlang 26.2.5 | - | - | **✅ 已安装到 `E:\middleware\erlang`** |
| RabbitMQ 3.13.7 | 127.0.0.1:5672 / 15672 | guest / guest | **✅ 已安装到 `E:\middleware\rabbitmq_server-3.13.7`** |

服务端口：网关 18080、admin 18081、file 18082、portal 18083、mstemplate 18085

---

## 一、初始化数据库（✅ 已完成，已导入到 3307 的 MySQL 8.0）

> 下面是重新初始化时的做法，第一次跑可以直接跳过。

用 Navicat / DBeaver 连接 **MySQL 8.0（端口 3307，root / 118523）**，**按顺序**执行 `deploy\local\sql` 下的脚本：

1. `01-init-db.sql`：创建 `frameworkjava_nacos_dev`、`frameworkjava_dev` 两个库
2. `02-nacos-schema.sql`：Nacos 的表结构
3. `03-business-db.sql`：业务表和初始数据（约 850KB，含全国行政区划）
4. `04-nacos-config-data.sql`：Nacos 配置中心数据（Redis、MySQL、RabbitMQ、网关路由等）

或者用命令行（在 `deploy\local\sql` 目录下）：

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h localhost -P 3307 -uroot -p118523 --default-character-set=utf8mb4 -e "source 01-init-db.sql; source 02-nacos-schema.sql; source 03-business-db.sql; source 04-nacos-config-data.sql;"
```

> 02、03 只能执行一次（建表语句没有 `IF NOT EXISTS`）。要重来就先删掉这两个库，再从 01 开始。04 可以重复执行。

## 二、启动 Redis（✅ 已在运行：3.0.504，6379 端口）

如果 Redis 已经作为 Windows 服务在运行（安装时默认会注册），就跳过这一步。否则：

```powershell
cd "C:\Program Files\Redis"
.\redis-server.exe redis.windows.conf
```

验证：`.\redis-cli.exe ping` 返回 `PONG`

> 这个 Redis 是微软移植的 3.0 版本，一般能用。如果启动服务时报 Redis 版本或命令不支持，换成 Memurai 或 [redis-windows](https://github.com/redis-windows/redis-windows)（5.x/7.x），配置不用改。

## 三、一键启动 Nacos + RabbitMQ（✅ 已全部安装到 `E:\middleware`）

平时每次写代码前，直接双击运行 **`deploy\local\start-middleware.bat`** 即可！它会弹出两个黑窗口：

1. **Nacos 窗口**（约 10 秒启动完成）：打开 http://127.0.0.1:8848/nacos ，切到 **命名空间 `frameworkjava-dev`**，可以看到 11 个配置。
2. **RabbitMQ 窗口**（首次弹窗如果遇到 Windows 防火墙拦截 `erl.exe` / `epmd.exe`，点**允许访问**）：
   - 打开 http://127.0.0.1:15672 ，用 `guest` / `guest` 登录
   - **首次使用时**，在 **Queues and Streams** 页面点 **Add a new queue**，输入名称 `testQueue` 点 **Add queue**（`meng-mstemplate` 消费者要用，只需建一次，以后会持久化保留）

> 注意：学习期间保持这两个黑窗口开着不要关（MySQL 8.0 和 Redis 已经是系统后台服务，开机自启不用管）。

## 五、在 IDEA 中启动服务

1. 用 IDEA 打开 `meng-framework-java-master` 目录（根目录是聚合 pom）
2. Project Structure 中的 SDK 选 `E:\jdk`（17），Maven 选你自己的 settings（`E:\Maven`）
3. 在 Maven 面板对根项目执行 `clean`、`compile`
4. 按顺序运行各模块的 `*Application` 启动类，**不需要配置任何环境变量**（`bootstrap.yml` 已默认 `RUN_ENV=dev`、`NACOS_ADDR=127.0.0.1:8848`）：
   1. `MengAdminServiceApplication`（18081）
   2. `MengPortalServiceApplication`（18083）
   3. `MengMstemplateServiceApplication`（18085）
   4. `MengGatewayApplication`（18080）
   5. `MengFileServiceApplication`：**先不启动**（需要阿里云 OSS）

启动后，Nacos 控制台的 **服务管理 → 服务列表**（frameworkjava-dev）里应该能看到这些服务。

## 六、接口测试（都走网关 18080）

**1. mstemplate 测试接口（白名单，不需要 Token）**
```
GET  http://localhost:18080/mstemplate/test/info
POST http://localhost:18080/mstemplate/test/redis/add
GET  http://localhost:18080/mstemplate/test/redis/get
```

**2. 管理端密码登录**
```
POST http://localhost:18080/admin/sys_user/login/password
Content-Type: application/json

{ "phone": "18888888888", "password": "f10bd64cefdb5cf15e2f2adb5f8dfbc3" }
```
`password` 是明文 `123456789` 经 AES 加密后的值。返回的 `accessToken` 放进请求头后，就能访问需要登录的接口：
```
GET http://localhost:18080/admin/sys_user/login_info/get
Authorization: Bearer <accessToken>
```

**3. C 端验证码登录**（本地不真的发短信，验证码固定为 `123456`）
```
GET  http://localhost:18080/portal/user/send_code?phone=13800000000
POST http://localhost:18080/portal/user/login/code
{ "phone": "13800000000", "code": "123456" }
```

---

## 本地化改了哪些地方

| 文件 | 改动 |
|---|---|
| 5 个服务的 `bootstrap.yml` | 提供本地默认 `RUN_ENV=dev`、`NACOS_ADDR=127.0.0.1:8848`，移除未启用的 Nacos 账号密码；`mstemplate` 补上遗漏的 `share-caffeine` 配置 |
| `meng-common-redis` 的 `RedisConfig.java` | 加上 `@AutoConfigureBefore` 解决网关启动时与 Redisson 的 `redisTemplate` Bean 冲突 |
| `deploy/local/sql/04-nacos-config-data.sql` | 纯 ASCII 注释防止 Windows GBK 环境下 SnakeYAML 解析报 `MalformedInputException` |
| 根 `pom.xml` | `runenv` 改成 `dev`，`nacos.addr` 改成 `127.0.0.1:8848`（只影响 Docker 打包） |
| `deploy/local/**` | 新增：本地 SQL、Nacos 配置文件和本指南 |
| 网关路由（在 04 脚本里） | 修正原配置的错误：`lb://mstemplate` 改成 `lb://meng-mstemplate` |

## 常见问题

- **服务启动报连不上 `127.0.0.1:8848` / 9848**：Nacos 没启动，或者没用单机模式（`-m standalone`）启动
- **Nacos 启动报 `No DataSource set`**：MySQL 没启动、密码不对，或者 02 脚本没执行
- **服务启动后读不到配置（比如 `Could not resolve placeholder 'caffeine.build...'`）**：04 脚本没执行，或者配置不在 `frameworkjava-dev` 命名空间
- **mstemplate 一直报 `testQueue` NOT_FOUND**：去 RabbitMQ 后台新建 `testQueue` 队列
- **admin 启动时报 RabbitMQ 连接错误**：RabbitMQ 服务没启动
