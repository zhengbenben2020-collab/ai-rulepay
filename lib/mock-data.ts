// ============================================================
// AI RulePay - Centralized Mock Data
// All demo data lives here for single-source-of-truth management
// ============================================================

import type {
  Member, Rule, CheckResult, Deduction, Transaction,
  GroupAccount, Approval, ChatMessage, GroupInfo, Vote, RiskAlert, KpiData,
} from "./types";

// ─── Members ───────────────────────────────────────────────
export const MEMBERS: Member[] = [
  { id: "m1", name: "张三", avatar: "👨‍💻", role: "前端开发", department: "产品组", balance: 500, violations: 0, complianceScore: 98, streak: 24 },
  { id: "m2", name: "李四", avatar: "👩‍💻", role: "后端开发", department: "产品组", balance: 420, violations: 1, complianceScore: 95, streak: 18 },
  { id: "m3", name: "王五", avatar: "👨‍🔧", role: "测试工程师", department: "测试组", balance: 150, violations: 7, complianceScore: 62, streak: 3 },
  { id: "m4", name: "赵六", avatar: "👩‍🎨", role: "UI设计师", department: "产品组", balance: 280, violations: 5, complianceScore: 72, streak: 5 },
  { id: "m5", name: "孙七", avatar: "👨‍💼", role: "产品经理", department: "产品组", balance: 380, violations: 4, complianceScore: 78, streak: 8 },
  { id: "m6", name: "周八", avatar: "👩‍🔬", role: "数据分析", department: "运营组", balance: 350, violations: 3, complianceScore: 82, streak: 12 },
  { id: "m7", name: "陈志远", avatar: "👨‍💼", role: "技术总监", department: "管理层", balance: 600, violations: 0, complianceScore: 99, streak: 52 },
  { id: "m8", name: "林小燕", avatar: "👩‍🎤", role: "产品经理", department: "产品组", balance: 450, violations: 1, complianceScore: 92, streak: 15 },
];

// ─── Group Chat ────────────────────────────────────────────
export const GROUP_LIST: GroupInfo[] = [
  { id: 1, name: "支付业务部项目群", members: 28, unread: 3, pinned: true, active: true, avatar: "💼" },
  { id: 2, name: "前端技术交流群", members: 45, unread: 0, pinned: true, active: false, avatar: "⚡" },
  { id: 3, name: "产品需求评审群", members: 16, unread: 1, pinned: false, active: false, avatar: "📋" },
  { id: 4, name: "Q2 OKR对齐群", members: 12, unread: 0, pinned: false, active: false, avatar: "🎯" },
  { id: 5, name: "值班运维群", members: 8, unread: 5, pinned: false, active: false, avatar: "🛡️" },
  { id: 6, name: "新人入职交流群", members: 32, unread: 0, pinned: false, active: false, avatar: "🌟" },
];

export const CHAT_MESSAGES: ChatMessage[] = [
  { id: 1, sender: "系统通知", avatar: "📢", content: "欢迎加入「支付业务部项目群」，当前成员28人", time: "09:00", type: "system" },
  { id: 2, sender: "陈志远", avatar: "👨‍💼", role: "技术总监", content: "各位早上好，本周sprint review定在周四下午3点，请各组提前准备好演示内容。", time: "09:15", type: "normal" },
  { id: 3, sender: "林小燕", avatar: "👩‍💻", role: "产品经理", content: "收到，我这边会提前整理好需求验收清单。", time: "09:18", type: "normal" },
  { id: 4, sender: "王浩然", avatar: "👨‍💻", role: "前端开发", content: "好的，支付流程优化的demo我今天能跑通。", time: "09:20", type: "normal" },
  { id: 5, sender: "陈志远", avatar: "👨‍💼", role: "技术总监", content: "请大家周五18:00前更新周报。未完成自动贡献50元团建基金。", time: "09:32", type: "rule", isRule: true },
  { id: 6, sender: "张伟", avatar: "👨‍🔧", role: "后端开发", content: "收到，老规矩了 😄", time: "09:33", type: "normal" },
  { id: 7, sender: "林小燕", avatar: "👩‍💻", role: "产品经理", content: "好的，我设个闹钟提醒自己 ⏰", time: "09:34", type: "normal" },
];

// ─── Rules ─────────────────────────────────────────────────
export const RULES: Rule[] = [
  { id: "r1", name: "周报更新", sourceMessage: "请大家周五18:00前更新周报。未完成自动贡献50元团建基金。", sender: "陈志远", deadline: "每周五 18:00", penalty: 50, targets: ["全员"], checkMethod: "document", status: "active", confidence: 96, createdAt: "2024-03-01" },
  { id: "r2", name: "OKR季度更新", sourceMessage: "季度末前完成OKR更新，未完成罚款100元。", sender: "陈志远", deadline: "每季度末", penalty: 100, targets: ["全员"], checkMethod: "system", status: "active", confidence: 92, createdAt: "2024-01-15" },
  { id: "r3", name: "Code Review", sourceMessage: "每日代码需完成Review，未完成罚30元。", sender: "陈志远", deadline: "每日 20:00", penalty: 30, targets: ["开发组"], checkMethod: "system", status: "active", confidence: 88, createdAt: "2024-02-10" },
  { id: "r4", name: "会议纪要输出", sourceMessage: "会后2小时内输出纪要，未完成罚20元。", sender: "林小燕", deadline: "会后2小时", penalty: 20, targets: ["会议参与者"], checkMethod: "document", status: "paused", confidence: 85, createdAt: "2024-02-20" },
];

// ─── AI Rule Detection Result ──────────────────────────────
export const DETECTED_RULE = {
  taskName: "周报更新",
  deadline: "周五 18:00",
  penalty: 50,
  targets: "项目组全体成员（28人）",
  checkMethod: "文档系统自动扫描",
  confidence: 96,
  sourceMessage: "请大家周五18:00前更新周报。未完成自动贡献50元团建基金。",
};

// ─── Compliance Check Results ──────────────────────────────
export const CHECK_RESULTS: CheckResult[] = [
  { memberId: "m1", memberName: "张三", status: "completed", score: 92, lastUpdate: "2024-03-14 16:30", docTitle: "第11周工作周报 - 支付流程优化", details: { progress: true, achievement: true, risk: true, nextPlan: true }, deductions: [] },
  { memberId: "m2", memberName: "李四", status: "completed", score: 88, lastUpdate: "2024-03-14 17:45", docTitle: "第11周工作周报 - 订单接口重构", details: { progress: true, achievement: true, risk: true, nextPlan: false }, deductions: [{ reason: "下周计划不够具体", points: -12 }] },
  { memberId: "m3", memberName: "王五", status: "failed", score: 18, lastUpdate: "—", docTitle: "未检测到周报文档", details: { progress: false, achievement: false, risk: false, nextPlan: false }, deductions: [{ reason: "缺少成果描述", points: -30 }, { reason: "缺少风险分析", points: -25 }, { reason: "缺少下周计划", points: -15 }, { reason: "缺少本周进度", points: -12 }] },
  { memberId: "m4", memberName: "赵六", status: "failed", score: 35, lastUpdate: "2024-03-13 09:20", docTitle: "第11周工作周报 - 设计稿交付（草稿）", details: { progress: true, achievement: false, risk: false, nextPlan: false }, deductions: [{ reason: "缺少成果描述", points: -25 }, { reason: "缺少风险分析", points: -20 }, { reason: "内容不完整（草稿状态）", points: -20 }] },
];

// ─── Deductions ────────────────────────────────────────────
export const DEDUCTIONS: Deduction[] = [
  { id: "d1", memberId: "m3", memberName: "王五", memberAvatar: "👨‍🔧", memberRole: "测试工程师", ruleId: "r1", ruleName: "周报更新", amount: 50, reason: "周报未提交", status: "success", createdAt: "2024-03-15 14:06" },
  { id: "d2", memberId: "m4", memberName: "赵六", memberAvatar: "👩‍🎨", memberRole: "UI设计师", ruleId: "r1", ruleName: "周报更新", amount: 50, reason: "周报不完整（草稿）", status: "success", createdAt: "2024-03-15 14:06" },
];

// ─── Treasury ──────────────────────────────────────────────
export const TREASURY = {
  totalBalance: 2500,
  monthlyIncome: 850,
  monthlyExpense: 620,
  growthRate: 13.2,
};

export const GROUP_ACCOUNTS: GroupAccount[] = [
  { id: "ga1", name: "产品组", balance: 850, members: 8, trend: "+12%", icon: "💼" },
  { id: "ga2", name: "测试组", balance: 1200, members: 6, trend: "+8%", icon: "🧪" },
  { id: "ga3", name: "运营组", balance: 450, members: 5, trend: "-3%", icon: "📊" },
];

export const TRANSACTIONS: Transaction[] = [
  { id: "t1", type: "income", amount: 50, description: "王五 · 周报违规", category: "规则处罚", createdAt: "14:06" },
  { id: "t2", type: "income", amount: 50, description: "赵六 · 周报违规", category: "规则处罚", createdAt: "14:06" },
  { id: "t3", type: "expense", amount: 120, description: "下午茶采购", category: "团建", createdAt: "昨日" },
  { id: "t4", type: "income", amount: 30, description: "孙七 · CR违规", category: "规则处罚", createdAt: "周三" },
  { id: "t5", type: "income", amount: 100, description: "周八 · OKR未更新", category: "规则处罚", createdAt: "周二" },
  { id: "t6", type: "expense", amount: 500, description: "团建聚餐", category: "团建", createdAt: "上周五" },
];

// ─── Chart Data ────────────────────────────────────────────
export const CHART_DATA = {
  weeklyExecution: [88, 91, 85, 93, 90, 94, 92],
  weeklyLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
  monthlyIncome: [420, 580, 390, 650, 520, 780, 610, 720, 850],
  monthlyExpense: [280, 350, 200, 420, 300, 500, 380, 450, 380],
  monthLabels: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月"],
  trendIncome: [320, 450, 380, 520, 480, 600, 550, 680, 720, 650, 780, 850],
  trendExpense: [200, 150, 280, 350, 200, 450, 300, 280, 400, 350, 500, 380],
};

// ─── Team Performance ──────────────────────────────────────
export const TEAM_PERFORMANCE = [
  { name: "产品组", rate: 96, tasks: 18, color: "blue" as const },
  { name: "前端组", rate: 94, tasks: 15, color: "cyan" as const },
  { name: "后端组", rate: 91, tasks: 12, color: "purple" as const },
  { name: "测试组", rate: 78, tasks: 8, color: "red" as const },
];

// ─── Approval ──────────────────────────────────────────────
export const APPROVAL_EXAMPLE: Approval = {
  id: "a1",
  applicant: "张三",
  applicantAvatar: "👨‍💻",
  title: "团队聚餐",
  amount: 500,
  purpose: "项目上线庆祝",
  category: "团建活动",
  aiRisk: "low",
  aiChecks: [
    { key: "budget", label: "预算检查", description: "未超月度预算（剩余¥2,000）", passed: true },
    { key: "compliance", label: "规则合规", description: "属于允许的支出类型", passed: true },
    { key: "duplicate", label: "重复检查", description: "近30天无重复申请", passed: true },
    { key: "history", label: "历史参考", description: "符合历史消费记录（上次¥450）", passed: true },
  ],
  votes: [
    { memberId: "m2", memberName: "李四", memberAvatar: "👩‍💻", vote: "agree", time: "15:01" },
    { memberId: "m3", memberName: "王浩然", memberAvatar: "👨‍💻", vote: "agree", time: "15:03" },
    { memberId: "m8", memberName: "林小燕", memberAvatar: "👩‍🎤", vote: "agree", time: "15:05" },
    { memberId: "m7", memberName: "陈志远", memberAvatar: "👨‍💼", vote: "agree", time: "15:08" },
    { memberId: "m6", memberName: "周八", memberAvatar: "👩‍🔬", vote: "disagree", time: "15:10" },
    { memberId: "m5", memberName: "张伟", memberAvatar: "👨‍🔧", vote: "agree", time: "15:12" },
    { memberId: "m4", memberName: "孙七", memberAvatar: "👨‍💼", vote: "agree", time: "15:15" },
  ],
  status: "paid",
  createdAt: "2024-03-15 14:50",
};

// ─── Risk Alerts ───────────────────────────────────────────
export const RISK_ALERTS: RiskAlert[] = [
  { level: "high", title: "测试组连续三周执行率最低", description: "当前78%，低于团队平均15个百分点", action: "建议优化任务管理" },
  { level: "medium", title: "本月扣款金额较上月增长32%", description: "异常增长可能需要调整规则力度", action: "建议审查规则设置" },
  { level: "low", title: "2笔支出申请待审批超24小时", description: "可能影响团队活动正常开展", action: "建议尽快处理" },
];

// ─── Dashboard KPIs ────────────────────────────────────────
export const KPI_DATA: KpiData[] = [
  { label: "本月任务数", value: 53, unit: "个", trend: "+8", trendDir: "up" },
  { label: "执行率", value: 92, unit: "%", trend: "+3.2%", trendDir: "up" },
  { label: "自动扣款金额", value: 850, unit: "元", prefix: "¥", trend: "+32%", trendDir: "up" },
  { label: "基金余额", value: 3500, unit: "元", prefix: "¥", trend: "+12%", trendDir: "up" },
  { label: "待审批支出", value: 2, unit: "笔", trend: "需处理", trendDir: "alert" },
];

// ─── Scan Logs ─────────────────────────────────────────────
export const SCAN_LOGS = [
  { time: "14:00:01", action: "启动周报合规检查引擎", type: "info" as const },
  { time: "14:00:02", action: "加载规则：周报更新 (Rule #004)", type: "info" as const },
  { time: "14:00:03", action: "扫描成员列表... 共4人", type: "info" as const },
  { time: "14:00:05", action: "扫描张三文档... 最后编辑 3月14日 16:30", type: "success" as const },
  { time: "14:00:07", action: "扫描李四文档... 最后编辑 3月14日 17:45", type: "success" as const },
  { time: "14:00:09", action: "扫描王五文档... 未找到更新记录", type: "error" as const },
  { time: "14:00:11", action: "扫描赵六文档... 内容为草稿状态", type: "warning" as const },
  { time: "14:00:13", action: "AI评分引擎启动... 逐篇分析内容质量", type: "info" as const },
  { time: "14:00:18", action: "检查完成 · 违规 2人 · 即将触发自动扣款", type: "error" as const },
];

// ─── Payment Flow Steps ────────────────────────────────────
export const PAYMENT_FLOW_STEPS = [
  { id: 1, time: "15:20:01", action: "审批通过确认" },
  { id: 2, time: "15:20:02", action: "生成支付单 #PAY-20240315-001" },
  { id: 3, time: "15:20:03", action: "资金冻结 ¥500（团队金库）" },
  { id: 4, time: "15:20:04", action: "风控校验通过" },
  { id: 5, time: "15:20:05", action: "执行转账 → 张三账户" },
  { id: 6, time: "15:20:06", action: "交易完成 · 通知群成员" },
];
