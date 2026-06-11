# AI RulePay - 项目目录结构

```
ai-rulepay/
│
├── app/                                # Next.js 15 App Router
│   ├── layout.tsx                      # 根布局（HTML/Body/全局样式）
│   ├── page.tsx                        # 根路由 → redirect /dashboard
│   └── (app)/                          # Route Group（共享侧边栏布局）
│       ├── layout.tsx                  # App Shell（Sidebar + main）
│       ├── dashboard/page.tsx          # /dashboard
│       ├── group-chat/page.tsx         # /group-chat
│       ├── task-parser/page.tsx        # /task-parser
│       ├── compliance-check/page.tsx   # /compliance-check
│       ├── auto-deduction/page.tsx     # /auto-deduction
│       ├── team-treasury/page.tsx      # /team-treasury
│       └── withdraw-approval/page.tsx  # /withdraw-approval
│
├── components/
│   ├── layout/                         # 布局组件
│   │   ├── index.ts                    # Barrel export
│   │   ├── Sidebar.tsx                 # 侧边导航栏
│   │   └── PageHeader.tsx              # 页面顶部栏
│   │
│   ├── shared/                         # 可复用共享组件
│   │   └── index.tsx                   # KpiCard, StatusBadge, GlowCard,
│   │                                   # ScoreRing, SectionHeader,
│   │                                   # ThinkingDots, ProgressBar
│   │
│   └── pages/                          # 页面级组件（"use client"）
│       ├── index.ts                    # Barrel export
│       ├── DashboardPage.tsx           # CEO驾驶舱大屏
│       ├── GroupChatPage.tsx           # 群聊模拟 + AI规则识别
│       ├── TaskParserPage.tsx          # AI任务解析引擎
│       ├── ComplianceCheckPage.tsx     # AI合规检查引擎
│       ├── AutoDeductionPage.tsx       # 自动扣款执行中心
│       ├── TeamTreasuryPage.tsx        # 团队金库驾驶舱
│       └── WithdrawApprovalPage.tsx    # 支出审批全流程
│
├── lib/                                # 核心库
│   ├── types.ts                        # TypeScript 类型定义
│   ├── constants.ts                    # 设计令牌 + 导航 + 颜色体系
│   ├── utils.ts                        # 工具函数（cn, formatCurrency, dataToPath...）
│   └── mock-data.ts                    # 统一 Mock 数据源（单一事实来源）
│
├── hooks/                              # 自定义 Hooks
│   └── index.ts                        # useAnimatedValue, useStepFlow,
│                                       # useTypingEffect, useProgressiveReveal,
│                                       # useAutoScroll
│
├── styles/
│   └── globals.css                     # Tailwind + CSS变量 + 自定义工具类
│
├── public/
│   └── (静态资源)
│
├── package.json                        # 依赖: next, react, framer-motion,
│                                       #        lucide-react, clsx, tailwind-merge
├── tsconfig.json                       # TypeScript 配置 + @/ 路径别名
├── tailwind.config.ts                  # Tailwind 主题扩展 + 动画关键帧
├── postcss.config.js                   # PostCSS 配置
└── next.config.mjs                     # Next.js 配置
```

---

## 架构设计原则

### 1. App Router (Route Groups)
- 使用 `(app)` Route Group 实现共享布局（Sidebar）
- 根 `/` 自动重定向到 `/dashboard`
- 每个页面路由对应独立目录，page.tsx 仅做 re-export

### 2. 组件分层
```
app/(app)/xxx/page.tsx      → 路由入口（thin）
components/pages/XxxPage    → 页面逻辑（"use client"）
components/shared/          → 跨页面复用组件
components/layout/          → 全局布局组件
```

### 3. 统一颜色体系 (`lib/constants.ts`)
```typescript
THEME_COLORS = { blue, emerald, amber, purple, red, cyan }
// 每个颜色提供: bg, border, text, glow, fill
STATUS_COLORS = { active, paused, expired, success, failed, pending, processing }
RISK_COLORS   = { low, medium, high }
```

### 4. 统一图标体系
- 全部使用 `lucide-react`（400+ 图标）
- 统一 size 规范: header=20, body=16-18, inline=14
- 不再使用内联 SVG

### 5. 统一 Mock 数据 (`lib/mock-data.ts`)
- 所有 Mock 数据集中管理
- 页面通过 import 引用，不再硬编码
- 数据结构与 `types.ts` 类型一一对应
- 修改数据时只需改一处

### 6. 统一 Hooks (`hooks/index.ts`)
- `useAnimatedValue` — 数字滚动动画
- `useStepFlow` — 多步骤流程控制
- `useTypingEffect` — AI思考文字轮播
- `useProgressiveReveal` — 列表逐步显示
- `useAutoScroll` — 自动滚动到底部

---

## 启动方式

```bash
cd ai-rulepay
npm install
npm run dev
# → http://localhost:3000
```
