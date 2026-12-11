# meng-cloud-scaffold

基于 Spring Boot 3.3.3 + Spring Cloud 2023 + Spring Cloud Alibaba 的微服务脚手架学习仓库，包含**完整重构后的可本地运行源码**与**分阶段学习笔记 / 排坑记录**。

> 注意：本仓库用于个人微服务架构学习、本地环境搭建与源码剖析记录，已将原工程包路径统一重构为 `com.meng`，并对镜像仓库/第三方占位密钥做了脱敏处理。

---

## 技术栈

| 类别 | 组件 / 版本 |
|---|---|
| 基础框架 | JDK 17、Spring Boot 3.3.3、Spring Cloud 2023.0.3 |
| 服务治理与配置 | Spring Cloud Alibaba 2023.0.1.2（Nacos 2.2.3） |
| 网关与远程调用 | Spring Cloud Gateway（WebFlux）、OpenFeign（OkHttp）、LoadBalancer |
| 数据与缓存 | MySQL 8.0、MyBatis-Plus 3.5.7、Redis + Redisson 3.29.0、Caffeine |
| 消息队列 | RabbitMQ 3.13.7（Erlang OTP 26.2.5） |
| 安全与工具 | JWT（jjwt）、Hutool、Lombok、AES/SHA-256 |

---

## 仓库目录

```text
.
├── notes/                                         # 学习笔记与排坑总结
│   ├── 00-本地环境搭建与排坑记录.md
│   ├── 01-第一阶段-脚手架骨架与自动装配笔记.md
│   ├── 02-第二阶段-公共底座源码精读任务书.md
│   ├── 03-第三阶段-登录鉴权与跨服务链路任务书.md
│   └── 04-第四阶段-业务设计模式与新增微服务实战任务书.md
├── meng-admin-ui/                                 # Vue3 + TS + Element Plus 管理控制台
│   ├── vite.config.ts                             # /api 代理转发至网关 18080
│   └── src/views/                                 # 登录、系统管理、字典/参数、区划、组件实验室
└── meng-framework-java-master/                    # 微服务脚手架源码（已重构为 com.meng）
    ├── meng-common/                               # 公共底座（Starter 自动装配）
    │   ├── meng-common-domain                     # R、ResultCode、ServiceException、常量
    │   ├── meng-common-core                       # 工具类、线程池配置、RestTemplate
    │   ├── meng-common-redis                      # RedisService（TypeReference/Lua）、RedissonLock
    │   ├── meng-common-cache                      # Caffeine + Redis 二级缓存
    │   ├── meng-common-security                   # JwtUtil、TokenService、GlobalExceptionHandler
    │   ├── meng-common-rabbitmq                   # RabbitMQ 通用配置
    │   └── meng-common-message                    # 阿里云短信与验证码限流逻辑
    ├── meng-gateway/                              # 统一网关（18080）：路由转发 + AuthFilter 鉴权
    ├── meng-admin/                                # 后台管理服务（18081）：用户、参数、字典、地图
    ├── meng-portal/                               # C端门户服务（18083）：验证码/微信登录、Feign 调用
    ├── meng-file/                                 # 文件服务（18082）：阿里云 OSS 自动配置
    ├── meng-mstemplate/                           # 组件测试模板服务（18085）
    └── deploy/local/                              # Windows 本地一键运行脚本、SQL 与 Nacos 配置
```

---

## 学习路线与进度

- [x] **第零阶段：Windows 本地环境搭建与接口全链路跑通** → 详见 [00-本地环境搭建与排坑记录.md](notes/00-%E6%9C%AC%E5%9C%B0%E7%8E%AF%E5%A2%83%E6%90%AD%E5%BB%BA%E4%B8%8E%E6%8E%92%E5%9D%91%E8%AE%B0%E5%BD%95.md)
- [x] **第一阶段：脚手架骨架、分包规范与自动装配原理** → 详见 [01-第一阶段-脚手架骨架与自动装配笔记.md](notes/01-%E7%AC%AC%E4%B8%80%E9%98%B6%E6%AE%B5-%E8%84%9A%E6%89%8B%E6%9E%B6%E9%AA%A8%E6%9E%B6%E4%B8%8E%E8%87%AA%E5%8A%A8%E8%A3%85%E9%85%8D%E7%AC%94%E8%AE%B0.md)
- [x] **第二阶段：精读公共底座 `meng-common` 核心源码** → 任务书与笔记见 [02-第二阶段-公共底座源码精读任务书.md](notes/02-%E7%AC%AC%E4%BA%8C%E9%98%B6%E6%AE%B5-%E5%85%AC%E5%85%B1%E5%BA%95%E5%BA%A7%E6%BA%90%E7%A0%81%E7%B2%BE%E8%AF%BB%E4%BB%BB%E5%8A%A1%E4%B9%A6.md)
- [x] **第三阶段：Debug 追踪「登录 + 网关鉴权 + Feign 跨服务」完整链路** → 任务书与笔记见 [03-第三阶段-登录鉴权与跨服务链路任务书.md](notes/03-%E7%AC%AC%E4%B8%89%E9%98%B6%E6%AE%B5-%E7%99%BB%E5%BD%95%E9%89%B4%E6%9D%83%E4%B8%8E%E8%B7%A8%E6%9C%8D%E5%8A%A1%E9%93%BE%E8%B7%AF%E4%BB%BB%E5%8A%A1%E4%B9%A6.md)
- [ ] **第四阶段：业务设计模式拆解 & 动手新增微服务模块实战** → 任务书见 [04-第四阶段-业务设计模式与新增微服务实战任务书.md](notes/04-%E7%AC%AC%E5%9B%9B%E9%98%B6%E6%AE%B5-%E4%B8%9A%E5%8A%A1%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F%E4%B8%8E%E6%96%B0%E5%A2%9E%E5%BE%AE%E6%9C%8D%E5%8A%A1%E5%AE%9E%E6%88%98%E4%BB%BB%E5%8A%A1%E4%B9%A6.md)

---

## 本地快速启动

1. **中间件**：运行 `meng-framework-java-master/deploy/local/start-middleware.bat`（启动 Nacos 8848 与 RabbitMQ 5672/15672，MySQL 8.0 3307 与 Redis 6379 为系统服务）。
2. **启动微服务**：在 IDEA 中依次启动 `MengAdminServiceApplication`、`MengPortalServiceApplication`、`MengMstemplateServiceApplication`、`MengGatewayApplication`（无需额外配置环境变量，默认 `RUN_ENV=dev`、`NACOS_ADDR=127.0.0.1:8848`）。
3. **详细接口测试示例**：见 [deploy/local/README-local.md](meng-framework-java-master/deploy/local/README-local.md)。
