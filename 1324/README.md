# 卓越培训中心 - 手机端网站

本项目是一个为培训中心设计的响应式手机端网站，旨在提供优良的用户体验和美观的视觉效果。网站采用HTML5 + CSS3开发，包含首页的完整布局和功能模块。

## 快速启动

### 🐳 Docker 一键启动（推荐）

本项目采用 **Vite** 提供纯前端本地开发环境，并内置了自定义插件以无缝解析 `{include}` 指令。使用 Docker 可一键启动，无需在宿主机安装 Node 环境。

```bash
# 在项目根目录执行
docker compose up -d --build
```

启动后访问：**http://localhost:8080/template/default/wap/html/index.html**

> 停止服务：`docker compose down`
>
> 项目文件已挂载为 volume，修改代码后支持**局部热重载 (HMR)**，无需手动刷新浏览器。

### PbootCMS 环境部署（生产环境）

1. **环境准备**: 确保服务器支持 PHP 7.0+ 及 SQLite 或 MySQL。
2. **上传模板**: 将本项目内容上传到 PbootCMS 的 `template` 目录下。
3. **后台配置**: 登录管理后台 → "全局配置" → "站点信息" → 将"手机版主题"设置为 `default`。

## 目录结构

```
.
├── package.json                       # Node.js 依赖
├── vite.config.js                     # Vite 配置（包含 {include} 标签解析插件）
├── Dockerfile                         # Node/Vite 运行环境镜像配置
├── docker-compose.yml                 # Docker Compose 一键启动
├── images/
│   └── mobile.css                     # 核心样式文件
└── template/default/wap/html/
    ├── head.html                      # 头部片段（DOCTYPE → <body> + <header>）
    ├── index.html                     # 首页模板（通过 {include} 引入头尾）
    └── foot.html                      # 底部片段（<footer> + 全部 JS）
```
