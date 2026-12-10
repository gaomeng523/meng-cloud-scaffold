# 1、初始化数据库：创建nacos外接数据库frameworkjava_nacos_dev和脚手架业务数据库frameworkjava_dev
# 2、创建用户，用户名：mengdev 密码：meng@123
# 3、授予mengdev用户特定权限

CREATE database if NOT EXISTS `frameworkjava_nacos_test` default character set utf8mb4 collate utf8mb4_general_ci;
CREATE database if NOT EXISTS `frameworkjava_test` default character set utf8mb4 collate utf8mb4_general_ci;

CREATE USER 'mengdev'@'%' IDENTIFIED BY 'meng@123';
grant replication slave, replication client on *.* to 'mengdev'@'%';

GRANT ALL PRIVILEGES ON frameworkjava_nacos_test.* TO  'mengdev'@'%';
GRANT ALL PRIVILEGES ON frameworkjava_test.* TO  'mengdev'@'%';

FLUSH PRIVILEGES;
