# AI RulePay

> AI规则识别 + AI执行判定 + 自动支付执行 一体化组织规则管理平台（比赛 Demo）

基于 Next.js 15 App Router 构建的企业级 AI 支付产品演示，全量使用 Mock 数据。

## 功能页面

| 页面 | 路由 | 说明 |
|------|------|------|
| Dashboard | `/dashboard` | CEO 驾驶舱，核心指标 + AI 洞察 + 风险提示 |
| Group Chat | `/group-chat` | 群聊模拟 + AI 实时识别规则 |
| Task Parser | `/task-parser` | AI 任务解析引擎，自然语言 → 结构化规则 |
| Compliance Check | `/compliance-check` | AI 合规检查 + 周报评分 |
| Auto Deduction | `/auto-deduction` | 自动扣款执行 + 支付能力展示 |
| Team Treasury | `/team-treasury` | 团队金库数据驾驶舱 |
| Withdraw Approval | `/withdraw-approval` | 支出审批：AI风控 → 群投票 → 自动放款 |

## 技术栈

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React (图标)

## 本地运行

```bash
npm install
npm run dev
# 打开 http://localhost:3000
```

## 部署

### Vercel（推荐）

1. 将本项目 push 到 GitHub
2. 打开 [vercel.com/new](https://vercel.com/new)，Import 该仓库
3. Vercel 自动识别 Next.js，点击 Deploy

### 静态导出

项目已配置 `output: "export"`，`npm run build` 会生成 `out/` 静态文件夹，可上传至任意静态托管（如 Netlify Drop）。
