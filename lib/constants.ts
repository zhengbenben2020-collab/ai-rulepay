// ============================================================
// AI RulePay - Design Tokens & Constants
// ============================================================

// Navigation items
export const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { name: "Group Chat", href: "/group-chat", icon: "MessageSquare" },
  { name: "Task Parser", href: "/task-parser", icon: "Brain" },
  { name: "Compliance Check", href: "/compliance-check", icon: "ScanSearch" },
  { name: "Auto Deduction", href: "/auto-deduction", icon: "Zap" },
  { name: "Team Treasury", href: "/team-treasury", icon: "Vault" },
  { name: "Withdraw Approval", href: "/withdraw-approval", icon: "ClipboardCheck" },
] as const;

// Color palette mapping
export const STATUS_COLORS = {
  active: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20", dot: "bg-emerald-400" },
  paused: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20", dot: "bg-amber-400" },
  expired: { bg: "bg-slate-500/10", text: "text-slate-400", border: "border-slate-500/20", dot: "bg-slate-500" },
  success: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20", dot: "bg-emerald-400" },
  failed: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20", dot: "bg-red-400" },
  pending: { bg: "bg-slate-500/10", text: "text-slate-400", border: "border-slate-500/20", dot: "bg-slate-500" },
  processing: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20", dot: "bg-blue-400" },
} as const;

// Semantic color system for cards/charts
export const THEME_COLORS = {
  blue: {
    bg: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20",
    text: "text-blue-400",
    glow: "shadow-blue-500/10",
    fill: "#3b82f6",
  },
  emerald: {
    bg: "from-emerald-500/10 to-emerald-600/5",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    glow: "shadow-emerald-500/10",
    fill: "#10b981",
  },
  amber: {
    bg: "from-amber-500/10 to-amber-600/5",
    border: "border-amber-500/20",
    text: "text-amber-400",
    glow: "shadow-amber-500/10",
    fill: "#f59e0b",
  },
  purple: {
    bg: "from-purple-500/10 to-purple-600/5",
    border: "border-purple-500/20",
    text: "text-purple-400",
    glow: "shadow-purple-500/10",
    fill: "#8b5cf6",
  },
  red: {
    bg: "from-red-500/10 to-red-600/5",
    border: "border-red-500/20",
    text: "text-red-400",
    glow: "shadow-red-500/10",
    fill: "#ef4444",
  },
  cyan: {
    bg: "from-cyan-500/10 to-cyan-600/5",
    border: "border-cyan-500/20",
    text: "text-cyan-400",
    glow: "shadow-cyan-500/10",
    fill: "#06b6d4",
  },
} as const;

export type ThemeColor = keyof typeof THEME_COLORS;

// Risk level colors
export const RISK_COLORS = {
  low: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400", label: "低风险" },
  medium: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400", label: "中风险" },
  high: { bg: "bg-red-500/10", border: "border-red-500/20", text: "text-red-400", label: "高风险" },
} as const;

// Score thresholds
export const SCORE_THRESHOLDS = {
  excellent: { min: 80, color: "emerald", label: "优秀" },
  average: { min: 60, color: "amber", label: "一般" },
  poor: { min: 0, color: "red", label: "不合格" },
} as const;
