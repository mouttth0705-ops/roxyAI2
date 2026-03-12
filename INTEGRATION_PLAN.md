# RoxyAI Pro - DeepAgent + Browserwing 集成方案

## 📋 项目概述

**RoxyAI Pro** 是一个集成了 DeepAgent 深度推理能力和 Browserwing 浏览器控制能力的智能浏览器自动化系统，支持多浏览器并发任务调度、AI自然语言控制和企业级浏览器自动化。

## 🏗️ 技术架构设计（方案B）

### 整体架构图

```
┌─────────────────────────────────────────────────────────────────┐
│                    前端层 (Frontend Layer)                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  RoxyAI Web UI (React/Vue + TypeScript)                  │  │
│  │  - 浏览器窗口管理界面                                      │  │
│  │  - AI Agent 对话界面                                      │  │
│  │  - 脚本库管理                                            │  │
│  │  - 实时任务监控                                          │  │
│  │  - 团队协作功能                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │ WebSocket + REST API
┌────────────────────────▼────────────────────────────────────────┐
│                  API 网关层 (API Gateway)                        │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  FastAPI Gateway                                          │  │
│  │  - 请求路由                                               │  │
│  │  - 身份认证 (JWT)                                         │  │
│  │  - 限流控制                                               │  │
│  │  - WebSocket 管理                                         │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
┌───────▼──────┐  ┌──────▼──────┐  ┌─────▼─────┐
│ 任务调度层    │  │  推理层      │  │ 浏览器层   │
│ (Scheduler)  │  │ (Reasoning)  │  │ (Browser)  │
└──────────────┘  └──────────────┘  └───────────┘

┌─────────────────────────────────────────────────────────────────┐
│              任务调度层 (Task Scheduler Layer)                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Multi-Browser Task Scheduler (Python + Celery)          │  │
│  │  - 任务队列管理 (Redis)                                   │  │
│  │  - 浏览器实例池管理                                       │  │
│  │  - DeepAgent 实例池管理                                  │  │
│  │  - 任务优先级调度                                        │  │
│  │  - 负载均衡                                              │  │
│  │  - 任务状态追踪                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┴────────────────┐
        │                                 │
┌───────▼──────────┐            ┌─────────▼─────────┐
│  推理决策层       │            │  浏览器控制层      │
│ (Reasoning)      │            │ (Browser Control) │
└──────────────────┘            └───────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│           推理决策层 (DeepAgent Reasoning Layer)                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  DeepAgent Service (Python + vLLM)                        │  │
│  │  - 端到端深度推理                                         │  │
│  │  - 自然语言指令解析                                       │  │
│  │  - 动态工具发现与调用                                     │  │
│  │  - 自主记忆折叠 (Memory Folding)                         │  │
│  │  - 工具检索器 (Tool Retriever)                           │  │
│  │  - 任务规划与执行                                        │  │
│  │                                                           │  │
│  │  支持模型:                                                │  │
│  │  - QwQ-32B / DeepAgent-QwQ-32B                           │  │
│  │  - Qwen3-8B / Qwen3-30B-A3B-Thinking                     │  │
│  │  - Qwen2.5-Instruct (辅助模型)                           │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ Tool Calls
                         │
┌────────────────────────▼────────────────────────────────────────┐
│          浏览器控制层 (Browserwing Control Layer)                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Browserwing Executor API (Rust/Go + Playwright)         │  │
│  │  - HTTP API 服务 (端口: 8080)                             │  │
│  │  - 页面导航控制                                          │  │
│  │  - 元素交互 (点击、输入、选择)                            │  │
│  │  - 数据提取                                              │  │
│  │  - 可访问性快照分析 (Accessibility Snapshot)             │  │
│  │  - 截图与 JavaScript 执行                                │  │
│  │  - 批量操作支持                                          │  │
│  │  - RefID 元素识别系统                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┴────────────────┐
        │                                 │
┌───────▼──────────┐            ┌─────────▼─────────┐
│  Chromium 实例 1  │            │  Chromium 实例 N  │
│  - 指纹配置       │            │  - 指纹配置       │
│  - 用户数据目录   │            │  - 用户数据目录   │
│  - 代理设置       │            │  - 代理设置       │
└──────────────────┘            └───────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   数据持久化层 (Data Layer)                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  PostgreSQL / SQLite                                      │  │
│  │  - 用户数据                                               │  │
│  │  - 浏览器配置                                            │  │
│  │  - 脚本库                                                │  │
│  │  - 任务历史                                              │  │
│  │  - 团队协作数据                                          │  │
│  │                                                           │  │
│  │  Redis                                                    │  │
│  │  - 任务队列                                               │  │
│  │  - 会话缓存                                               │  │
│  │  - 实时状态                                               │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 核心优势技术集成

### 1. DeepAgent 核心能力

#### 1.1 端到端深度推理
- **统一推理流**：摆脱传统的 "Reason-Act-Observe" 循环
- **全局视角**：在单一思维流中完成任务理解、工具发现和动作执行
- **自主决策**：无需预定义工作流，完全自主推理

#### 1.2 自主记忆折叠 (Autonomous Memory Folding)
- **脑启发式记忆架构**：
  - **情节记忆 (Episodic Memory)**：关键事件和决策日志
  - **工作记忆 (Working Memory)**：当前子目标和近期计划
  - **工具记忆 (Tool Memory)**：工具使用经验和策略优化
- **长时程任务处理**：避免陷入错误探索路径
- **任务恢复能力**：支持中断后的智能恢复

#### 1.3 动态工具发现
- **可扩展工具集**：支持从 16,000+ API 中动态搜索
- **工具检索器**：基于语义的工具匹配
- **按需加载**：只加载任务所需的工具

#### 1.4 ToolPO 强化学习
- **LLM 工具模拟器**：稳定高效的训练环境
- **工具调用优势归因**：精确的学习信号
- **持续优化**：支持在线学习和策略改进

### 2. Browserwing 核心能力

#### 2.1 HTTP API 浏览器控制
- **RESTful API 设计**：易于集成和调用
- **端口**: `http://127.0.0.1:8080/api/v1/executor`
- **认证机制**：`X-BrowserWing-Key` 或 JWT Bearer Token

#### 2.2 可访问性快照分析 (Accessibility Snapshot)
- **智能元素识别**：比原始 DOM 更清晰
- **RefID 系统**：稳定的元素引用 (`@e1`, `@e2`, ...)
- **LLM 友好**：专为 AI 理解优化的页面结构
- **自动更新**：导航和点击后自动刷新

#### 2.3 多策略元素识别
1. **RefID** (推荐): `@e1`, `@e2` - 最可靠
2. **CSS Selector**: `#id`, `.class`
3. **XPath**: `//button[@id='login']`
4. **Text Content**: `Login`, `Sign Up`
5. **ARIA Label**: 自动搜索 `aria-label` 属性

#### 2.4 丰富的操作能力
- **导航**: navigate, go-back, go-forward, reload
- **交互**: click, type, select, hover, wait, press-key
- **提取**: extract, get-text, get-value, page-info
- **分析**: snapshot, clickable-elements, input-elements
- **高级**: screenshot, evaluate, batch, scroll, tabs
- **调试**: console-messages, network-requests, handle-dialog

#### 2.5 批量操作支持
- **原子性操作**：多步骤任务一次性执行
- **错误处理**：`stop_on_error` 控制
- **性能优化**：减少网络往返

#### 2.6 本地 Chromium 内核
- **配置路径**: `C:\Program Files\Google\Chrome\Application\chrome.exe`
- **用户数据目录**: `./chrome_user_data`
- **完全控制**：启动参数、指纹配置、代理设置

### 3. RoxyAI 现有优势

#### 3.1 优雅的 UI 设计
- **Windows 11 风格界面**
- **流畅的动画效果**
- **响应式设计**
- **直观的用户体验**

#### 3.2 脚本管理系统
- **脚本收藏**：保存常用自动化脚本
- **快捷执行**：一键执行收藏脚本
- **团队分享**：脚本协作和分发
- **版本管理**：脚本历史追踪

#### 3.3 AI Agent 对话界面
- **自然语言交互**
- **实时任务反馈**
- **任务进度可视化**
- **错误提示和建议**

## 🛠️ 技术栈选型

### 后端技术栈

#### 推理层 (DeepAgent)
```python
# 核心框架
- Python 3.10+
- vLLM (模型服务)
- FastAPI (API 服务)
- PyTorch (深度学习)

# 工具检索
- sentence-transformers (bge-large-en-v1.5)
- FAISS (向量检索)

# 推理模型
- QwQ-32B / DeepAgent-QwQ-32B (主推理模型)
- Qwen2.5-32B-Instruct (辅助模型)
- Qwen2.5-VL-32B-Instruct (视觉问答)
```

#### 浏览器控制层 (Browserwing)
```
# 核心框架
- Rust/Go (高性能服务)
- Playwright (浏览器自动化)
- Chromium (浏览器内核)

# API 服务
- Actix-web (Rust) / Gin (Go)
- HTTP/REST API
```

#### 任务调度层
```python
# 任务队列
- Celery (分布式任务队列)
- Redis (消息代理 + 缓存)

# 进程管理
- Supervisor / systemd
- Docker Compose (容器编排)

# 负载均衡
- Nginx (反向代理)
```

#### 数据层
```
# 数据库
- PostgreSQL (主数据库)
- SQLite (轻量级部署)

# ORM
- SQLAlchemy (Python)

# 缓存
- Redis (会话 + 队列)
```

### 前端技术栈

```typescript
// 框架选择
- React 18+ / Vue 3 (推荐 React)
- TypeScript 5+
- Vite (构建工具)

// UI 组件库
- Ant Design / Material-UI
- TailwindCSS (样式)
- Framer Motion (动画)

// 状态管理
- Zustand / Redux Toolkit
- React Query (服务端状态)

// 实时通信
- Socket.IO / WebSocket
- EventSource (SSE)

// 代码编辑器
- Monaco Editor (脚本编辑)
- CodeMirror (备选)
```

## 📁 新项目目录结构

```
RoxyAI-Pro/
├── backend/                          # 后端服务
│   ├── api_gateway/                  # API 网关
│   │   ├── __init__.py
│   │   ├── main.py                   # FastAPI 主应用
│   │   ├── routers/                  # 路由模块
│   │   │   ├── auth.py               # 认证路由
│   │   │   ├── tasks.py              # 任务路由
│   │   │   ├── browsers.py           # 浏览器管理路由
│   │   │   ├── scripts.py            # 脚本管理路由
│   │   │   └── websocket.py          # WebSocket 路由
│   │   ├── middleware/               # 中间件
│   │   │   ├── auth.py               # JWT 认证
│   │   │   ├── rate_limit.py         # 限流
│   │   │   └── cors.py               # CORS
│   │   └── config.py                 # 配置管理
│   │
│   ├── scheduler/                    # 任务调度器
│   │   ├── __init__.py
│   │   ├── task_scheduler.py         # 主调度器
│   │   ├── browser_pool.py           # 浏览器实例池
│   │   ├── agent_pool.py             # DeepAgent 实例池
│   │   ├── task_queue.py             # 任务队列管理
│   │   ├── load_balancer.py          # 负载均衡
│   │   └── celery_app.py             # Celery 配置
│   │
│   ├── deepagent/                    # DeepAgent 集成
│   │   ├── __init__.py
│   │   ├── agent_service.py          # Agent 服务
│   │   ├── reasoning_engine.py       # 推理引擎
│   │   ├── memory_folding.py         # 记忆折叠
│   │   ├── tool_discovery.py         # 工具发现
│   │   ├── tool_retriever.py         # 工具检索器
│   │   ├── models/                   # 模型管理
│   │   │   ├── qwq_model.py
│   │   │   ├── qwen_model.py
│   │   │   └── vqa_model.py
│   │   └── tools/                    # 工具定义
│   │       ├── browser_tools.py      # 浏览器工具集
│   │       ├── data_tools.py         # 数据处理工具
│   │       └── api_tools.py          # API 工具
│   │
│   ├── browserwing/                  # Browserwing 集成
│   │   ├── __init__.py
│   │   ├── client.py                 # Browserwing API 客户端
│   │   ├── browser_manager.py        # 浏览器管理器
│   │   ├── fingerprint.py            # 指纹配置
│   │   ├── proxy_manager.py          # 代理管理
│   │   └── executor/                 # 执行器封装
│   │       ├── navigation.py
│   │       ├── interaction.py
│   │       ├── extraction.py
│   │       └── snapshot.py
│   │
│   ├── database/                     # 数据库
│   │   ├── __init__.py
│   │   ├── models.py                 # SQLAlchemy 模型
│   │   ├── crud.py                   # CRUD 操作
│   │   ├── session.py                # 数据库会话
│   │   └── migrations/               # Alembic 迁移
│   │
│   ├── services/                     # 业务服务
│   │   ├── user_service.py           # 用户服务
│   │   ├── browser_service.py        # 浏览器服务
│   │   ├── script_service.py         # 脚本服务
│   │   ├── task_service.py           # 任务服务
│   │   └── team_service.py           # 团队服务
│   │
│   ├── utils/                        # 工具函数
│   │   ├── logger.py                 # 日志
│   │   ├── redis_client.py           # Redis 客户端
│   │   ├── jwt_handler.py            # JWT 处理
│   │   └── validators.py             # 数据验证
│   │
│   └── requirements.txt              # Python 依赖
│
├── frontend/                         # 前端应用
│   ├── public/                       # 静态资源
│   │   ├── index.html
│   │   └── favicon.ico
│   │
│   ├── src/
│   │   ├── main.tsx                  # 入口文件
│   │   ├── App.tsx                   # 根组件
│   │   │
│   │   ├── components/               # 组件
│   │   │   ├── Layout/               # 布局组件
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Taskbar.tsx
│   │   │   │   └── WindowControls.tsx
│   │   │   │
│   │   │   ├── Browser/              # 浏览器组件
│   │   │   │   ├── BrowserWindow.tsx
│   │   │   │   ├── BrowserList.tsx
│   │   │   │   ├── BrowserCard.tsx
│   │   │   │   └── BrowserConfig.tsx
│   │   │   │
│   │   │   ├── AIAgent/              # AI Agent 组件
│   │   │   │   ├── ChatPanel.tsx
│   │   │   │   ├── MessageList.tsx
│   │   │   │   ├── InputBox.tsx
│   │   │   │   └── QuickScripts.tsx
│   │   │   │
│   │   │   ├── Script/               # 脚本组件
│   │   │   │   ├── ScriptLibrary.tsx
│   │   │   │   ├── ScriptEditor.tsx
│   │   │   │   ├── ScriptCard.tsx
│   │   │   │   └── ScriptShare.tsx
│   │   │   │
│   │   │   ├── Task/                 # 任务组件
│   │   │   │   ├── TaskMonitor.tsx
│   │   │   │   ├── TaskList.tsx
│   │   │   │   ├── TaskDetail.tsx
│   │   │   │   └── TaskProgress.tsx
│   │   │   │
│   │   │   └── Common/               # 通用组件
│   │   │       ├── Button.tsx
│   │   │       ├── Modal.tsx
│   │   │       ├── Loading.tsx
│   │   │       └── Toast.tsx
│   │   │
│   │   ├── pages/                    # 页面
│   │   │   ├── Dashboard.tsx         # 仪表盘
│   │   │   ├── Browsers.tsx          # 浏览器管理
│   │   │   ├── Scripts.tsx           # 脚本库
│   │   │   ├── Tasks.tsx             # 任务中心
│   │   │   ├── Team.tsx              # 团队协作
│   │   │   └── Settings.tsx          # 设置
│   │   │
│   │   ├── hooks/                    # 自定义 Hooks
│   │   │   ├── useWebSocket.ts       # WebSocket Hook
│   │   │   ├── useBrowser.ts         # 浏览器 Hook
│   │   │   ├── useScript.ts          # 脚本 Hook
│   │   │   └── useTask.ts            # 任务 Hook
│   │   │
│   │   ├── stores/                   # 状态管理
│   │   │   ├── authStore.ts          # 认证状态
│   │   │   ├── browserStore.ts       # 浏览器状态
│   │   │   ├── scriptStore.ts        # 脚本状态
│   │   │   └── taskStore.ts          # 任务状态
│   │   │
│   │   ├── services/                 # API 服务
│   │   │   ├── api.ts                # API 客户端
│   │   │   ├── authService.ts        # 认证服务
│   │   │   ├── browserService.ts     # 浏览器服务
│   │   │   ├── scriptService.ts      # 脚本服务
│   │   │   └── taskService.ts        # 任务服务
│   │   │
│   │   ├── types/                    # TypeScript 类型
│   │   │   ├── browser.ts
│   │   │   ├── script.ts
│   │   │   ├── task.ts
│   │   │   └── user.ts
│   │   │
│   │   ├── utils/                    # 工具函数
│   │   │   ├── format.ts
│   │   │   ├── validation.ts
│   │   │   └── constants.ts
│   │   │
│   │   └── styles/                   # 样式文件
│   │       ├── globals.css
│   │       ├── variables.css
│   │       └── animations.css
│   │
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── browserwing_executor/             # Browserwing 执行器（独立服务）
│   ├── src/                          # Rust/Go 源码
│   │   ├── main.rs / main.go
│   │   ├── api/                      # API 路由
│   │   ├── browser/                  # 浏览器控制
│   │   ├── executor/                 # 执行器逻辑
│   │   └── utils/                    # 工具函数
│   │
│   ├── Cargo.toml / go.mod           # 依赖配置
│   └── config.toml                   # 配置文件
│
├── deepagent_models/                 # DeepAgent 模型文件
│   ├── qwq-32b/                      # QwQ 模型
│   ├── qwen2.5-32b-instruct/         # Qwen 辅助模型
│   ├── qwen2.5-vl-32b-instruct/      # Qwen VQA 模型
│   └── bge-large-en-v1.5/            # 工具检索器模型
│
├── data/                             # 数据目录
│   ├── benchmarks/                   # 基准测试数据
│   ├── tools/                        # 工具定义
│   ├── scripts/                      # 用户脚本
│   └── logs/                         # 日志文件
│
├── docker/                           # Docker 配置
│   ├── Dockerfile.backend            # 后端 Dockerfile
│   ├── Dockerfile.frontend           # 前端 Dockerfile
│   ├── Dockerfile.browserwing        # Browserwing Dockerfile
│   └── docker-compose.yml            # 编排配置
│
├── scripts/                          # 部署脚本
│   ├── setup.sh                      # 环境设置
│   ├── start_services.sh             # 启动服务
│   ├── stop_services.sh              # 停止服务
│   └── deploy.sh                     # 部署脚本
│
├── tests/                            # 测试
│   ├── backend/                      # 后端测试
│   ├── frontend/                     # 前端测试
│   └── integration/                  # 集成测试
│
├── docs/                             # 文档
│   ├── API.md                        # API 文档
│   ├── ARCHITECTURE.md               # 架构文档
│   ├── DEPLOYMENT.md                 # 部署文档
│   └── USER_GUIDE.md                 # 用户指南
│
├── config/                           # 配置文件
│   ├── base_config.yaml              # 基础配置
│   ├── dev.yaml                      # 开发环境
│   ├── prod.yaml                     # 生产环境
│   └── models_config.yaml            # 模型配置
│
├── .env.example                      # 环境变量示例
├── .gitignore
├── README.md                         # 项目说明
├── LICENSE                           # 许可证
└── CHANGELOG.md                      # 变更日志
```

## 🔄 核心工作流程

### 1. 用户指令处理流程

```
用户输入: "打开窗口1，登录 Instagram，点赞前10个帖子"
    ↓
前端 AI Agent 界面
    ↓ WebSocket
API Gateway (身份验证)
    ↓
任务调度器
    ├─ 创建任务
    ├─ 分配浏览器实例
    └─ 分配 DeepAgent 实例
    ↓
DeepAgent 推理层
    ├─ 自然语言理解
    ├─ 任务分解
    │   ├─ 子任务1: 打开浏览器窗口1
    │   ├─ 子任务2: 导航到 Instagram
    │   ├─ 子任务3: 执行登录
    │   └─ 子任务4: 点赞前10个帖子
    ├─ 工具发现
    │   ├─ 搜索浏览器控制工具
    │   └─ 搜索 Instagram 操作工具
    └─ 生成执行计划
    ↓
Browserwing 控制层
    ├─ 启动 Chromium 实例
    ├─ 导航到 URL
    ├─ 获取 Accessibility Snapshot
    ├─ 识别登录表单元素 (@e1, @e2, @e3)
    ├─ 填写用户名和密码
    ├─ 点击登录按钮
    ├─ 等待登录成功
    ├─ 滚动加载帖子
    ├─ 提取帖子元素
    └─ 批量点赞操作
    ↓
任务状态更新
    ├─ 实时进度推送 (WebSocket)
    ├─ 记录操作日志
    └─ 保存执行结果
    ↓
前端界面更新
    ├─ 显示任务进度
    ├─ 展示操作统计
    └─ 提供收藏/分享选项
```

### 2. 多浏览器并发调度流程

```
用户提交批量任务: "在10个窗口中同时执行养号任务"
    ↓
任务调度器接收请求
    ├─ 任务拆分: 创建10个子任务
    ├─ 检查资源可用性
    │   ├─ 可用浏览器实例: 5个
    │   ├─ 可用 DeepAgent 实例: 3个
    │   └─ 队列中等待: 5个任务
    └─ 负载均衡策略
        ├─ 优先级排序
        └─ 资源分配
    ↓
浏览器实例池管理
    ├─ 实例1: 任务A (运行中)
    ├─ 实例2: 任务B (运行中)
    ├─ 实例3: 任务C (运行中)
    ├─ 实例4: 任务D (运行中)
    ├─ 实例5: 任务E (运行中)
    └─ 等待实例释放...
    ↓
任务完成后
    ├─ 实例1 完成 → 分配任务F
    ├─ 实例2 完成 → 分配任务G
    └─ 继续处理队列...
    ↓
所有任务完成
    ├─ 汇总统计报告
    ├─ 通知用户
    └─ 清理资源
```

### 3. DeepAgent 记忆折叠流程

```
复杂任务: "分析竞品网站，提取产品信息，生成对比报告"
    ↓
DeepAgent 开始推理
    ├─ 初始推理 (Token 消耗: 2000)
    ├─ 导航到竞品网站1
    ├─ 提取产品数据
    ├─ 导航到竞品网站2
    ├─ 提取产品数据
    ├─ ... (继续操作)
    └─ Token 消耗达到阈值 (8000)
    ↓
触发自主记忆折叠
    ├─ 情节记忆生成
    │   └─ "已访问3个竞品网站，提取了45个产品数据"
    ├─ 工作记忆更新
    │   └─ "当前目标: 继续访问剩余2个网站"
    └─ 工具记忆整合
        └─ "成功使用 extract 工具提取数据，平均耗时2秒"
    ↓
压缩后的记忆 (Token: 500)
    ↓
继续推理
    ├─ 基于压缩记忆恢复上下文
    ├─ 继续访问剩余网站
    └─ 完成数据提取
    ↓
生成对比报告
```

## 🚀 实施步骤

### 阶段 1: 基础设施搭建 (Week 1-2)

1. **项目初始化**
   - 创建项目目录结构
   - 配置 Git 仓库
   - 设置开发环境

2. **后端框架搭建**
   - FastAPI Gateway 基础框架
   - 数据库设计和迁移
   - Redis 配置
   - JWT 认证系统

3. **前端框架搭建**
   - React + TypeScript 项目初始化
   - 基础组件库搭建
   - 路由配置
   - 状态管理设置

### 阶段 2: Browserwing 集成 (Week 3-4)

1. **Browserwing 服务部署**
   - 编译/部署 Browserwing Executor
   - 配置 Chromium 路径
   - 测试 HTTP API

2. **Python 客户端开发**
   - 封装 Browserwing API 调用
   - 实现浏览器管理器
   - 开发指纹配置模块
   - 实现代理管理

3. **工具集定义**
   - 将 Browserwing 操作封装为工具
   - 定义工具 Schema
   - 实现工具调用接口

### 阶段 3: DeepAgent 集成 (Week 5-6)

1. **模型部署**
   - 下载 QwQ-32B 模型
   - 配置 vLLM 服务
   - 部署辅助模型
   - 部署工具检索器

2. **推理引擎开发**
   - 实现端到端推理流程
   - 集成记忆折叠机制
   - 实现工具发现
   - 开发工具调用逻辑

3. **工具集成**
   - 连接 Browserwing 工具
   - 测试工具调用
   - 优化推理性能

### 阶段 4: 任务调度器开发 (Week 7-8)

1. **Celery 配置**
   - 配置 Celery Worker
   - 设置任务队列
   - 实现任务分发

2. **资源池管理**
   - 浏览器实例池
   - DeepAgent 实例池
   - 负载均衡策略

3. **任务监控**
   - 实时状态追踪
   - WebSocket 推送
   - 日志记录

### 阶段 5: 前端开发 (Week 9-10)

1. **核心页面开发**
   - 仪表盘
   - 浏览器管理
   - AI Agent 对话界面
   - 脚本库

2. **实时通信**
   - WebSocket 集成
   - 任务进度显示
   - 实时日志展示

3. **UI 优化**
   - 动画效果
   - 响应式适配
   - 主题定制

### 阶段 6: 测试与优化 (Week 11-12)

1. **功能测试**
   - 单元测试
   - 集成测试
   - 端到端测试

2. **性能优化**
   - 推理速度优化
   - 浏览器操作优化
   - 数据库查询优化

3. **文档编写**
   - API 文档
   - 部署文档
   - 用户指南

## 📊 核心 API 设计

### 1. 任务提交 API

```python
POST /api/v1/tasks/submit
Content-Type: application/json
Authorization: Bearer <token>

{
  "task_type": "natural_language",  # 或 "script_execution"
  "instruction": "打开窗口1，登录 Instagram，点赞前10个帖子",
  "browser_ids": ["browser_1"],
  "priority": "normal",  # low, normal, high
  "options": {
    "enable_memory_folding": true,
    "max_actions": 100,
    "timeout": 300
  }
}

Response:
{
  "success": true,
  "task_id": "task_123456",
  "status": "queued",
  "estimated_time": 120
}
```

### 2. 任务状态查询 API

```python
GET /api/v1/tasks/{task_id}
Authorization: Bearer <token>

Response:
{
  "task_id": "task_123456",
  "status": "running",  # queued, running, completed, failed
  "progress": 45,  # 0-100
  "current_step": "正在点赞第5个帖子",
  "logs": [
    {"timestamp": "2026-02-10T10:00:00Z", "level": "info", "message": "任务开始"},
    {"timestamp": "2026-02-10T10:00:05Z", "level": "info", "message": "浏览器已启动"},
    ...
  ],
  "result": null  # 完成后包含结果
}
```

### 3. WebSocket 实时推送

```javascript
// 客户端连接
const ws = new WebSocket('ws://localhost:8000/api/v1/ws/tasks/{task_id}');

// 接收消息
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  /*
  {
    "type": "progress",
    "task_id": "task_123456",
    "progress": 45,
    "message": "正在点赞第5个帖子"
  }
  */
};
```

### 4. 浏览器管理 API

```python
# 创建浏览器实例
POST /api/v1/browsers/create
{
  "name": "窗口1",
  "fingerprint": {
    "user_agent": "...",
    "screen_resolution": "1920x1080",
    "timezone": "Asia/Shanghai"
  },
  "proxy": {
    "host": "proxy.example.com",
    "port": 8080,
    "username": "user",
    "password": "pass"
  }
}

# 启动浏览器
POST /api/v1/browsers/{browser_id}/start

# 停止浏览器
POST /api/v1/browsers/{browser_id}/stop

# 列出所有浏览器
GET /api/v1/browsers
```

### 5. 脚本管理 API

```python
# 保存脚本
POST /api/v1/scripts/save
{
  "name": "Instagram 养号任务",
  "description": "自动点赞和评论",
  "content": {
    "instruction": "...",
    "options": {...}
  },
  "tags": ["instagram", "养号"]
}

# 分享脚本
POST /api/v1/scripts/{script_id}/share
{
  "team_members": ["user_2", "user_3"]
}

# 执行脚本
POST /api/v1/scripts/{script_id}/execute
{
  "browser_ids": ["browser_1", "browser_2"]
}
```

## 🔐 安全性设计

### 1. 认证与授权
- **JWT Token**: 用户认证
- **API Key**: 服务间认证
- **RBAC**: 基于角色的访问控制

### 2. 数据安全
- **密码加密**: bcrypt
- **敏感数据加密**: AES-256
- **HTTPS**: 传输加密

### 3. 限流与防护
- **Rate Limiting**: 防止 API 滥用
- **CORS**: 跨域保护
- **Input Validation**: 输入验证

## 📈 性能优化策略

### 1. 推理层优化
- **模型量化**: 使用 INT8/INT4 量化
- **批处理**: 批量推理请求
- **缓存**: 工具检索结果缓存

### 2. 浏览器层优化
- **实例复用**: 浏览器实例池
- **并发控制**: 限制并发数
- **资源清理**: 定期清理缓存

### 3. 数据库优化
- **索引**: 关键字段索引
- **连接池**: 数据库连接池
- **查询优化**: SQL 查询优化

## 🎯 核心优势总结

### 技术优势
1. **DeepAgent 深度推理**: 端到端自主决策，无需预定义工作流
2. **Browserwing 精确控制**: RefID 系统 + Accessibility Snapshot
3. **记忆折叠机制**: 处理长时程复杂任务
4. **动态工具发现**: 可扩展的工具生态系统
5. **多浏览器并发**: 高效的任务调度和资源管理

### 业务优势
1. **自然语言控制**: 降低使用门槛
2. **智能任务规划**: AI 自动分解和执行任务
3. **团队协作**: 脚本分享和团队管理
4. **企业级可靠性**: 完善的错误处理和监控
5. **可扩展性**: 支持分布式部署

## 📝 下一步行动

1. ✅ 完成架构设计文档
2. 🔄 创建新项目目录结构
3. 🔄 配置开发环境
4. 🔄 开始阶段 1 实施

---

**文档版本**: 1.0  
**创建日期**: 2026-02-10  
**作者**: RoxyAI Team
