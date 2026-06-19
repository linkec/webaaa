# WebAAA 后台管理系统

基于 **React 19 + Vite + TypeScript + TailwindCSS** 构建的后台管理系统，包含完整的
**登录 / 注册** 与 **项目管理** 功能。所有数据通过浏览器 `localStorage` 进行
mock 持久化，无需任何后端即可完整运行与演示。

## 功能特性

- 🔐 **账号体系**：登录、注册（含表单校验）、登出、会话保持、路由守卫
- 📊 **仪表盘**：项目统计卡片、状态分布、最近项目
- 📁 **项目管理**：新建 / 编辑 / 删除项目，关键字搜索 + 状态筛选
- 🎨 **现代 UI**：基于 Tailwind v4 的响应式界面、侧边栏布局、模态框、轻提示 Toast
- ⚡ **纯前端 Mock**：数据存于 `localStorage`，刷新不丢失

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | React 19 |
| 构建 | Vite 6 |
| 语言 | TypeScript |
| 样式 | TailwindCSS v4 |
| 路由 | React Router v7 |

## 快速开始

```bash
npm install      # 安装依赖
npm run dev      # 启动开发服务器 http://localhost:5173
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览生产构建
```

## 演示账号

| 用户名 | 密码 |
| --- | --- |
| `admin` | `admin123` |

也可以在注册页自行创建新账号。

## 目录结构

```
src/
├── api/            # mock 接口（auth / projects），模拟网络延迟
├── components/     # 通用组件、布局、图标
│   └── ui/         # Button / Input / Modal / StatusBadge 等基础组件
├── context/        # AuthContext（鉴权）、ToastContext（提示）
├── lib/            # localStorage 封装与工具函数
├── pages/          # 登录、注册、仪表盘、项目、设置、404
├── types/          # 全局类型定义
├── App.tsx         # 路由配置
└── main.tsx        # 应用入口
```

> 注意：本项目为前端演示版本，密码以明文存储于 `localStorage`，**切勿用于生产环境**。
> 接入真实后端时，只需将 `src/api/` 下的实现替换为真实的 HTTP 请求即可。
