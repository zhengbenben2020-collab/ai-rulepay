// ============================================================
// AI RulePay - TypeScript Type Definitions
// ============================================================

export interface Member {
  id: string;
  name: string;
  avatar: string;
  role: string;
  department: string;
  balance: number;
  violations: number;
  complianceScore: number;
  streak: number;
}

export interface Rule {
  id: string;
  name: string;
  sourceMessage: string;
  sender: string;
  deadline: string;
  penalty: number;
  targets: string[];
  checkMethod: "document" | "system" | "manual";
  status: "active" | "paused" | "expired";
  confidence: number;
  createdAt: string;
}

export interface CheckResult {
  memberId: string;
  memberName: string;
  status: "completed" | "failed" | "checking";
  score: number;
  lastUpdate: string;
  docTitle: string;
  details: {
    progress: boolean;
    achievement: boolean;
    risk: boolean;
    nextPlan: boolean;
  };
  deductions: { reason: string; points: number }[];
}

export interface Deduction {
  id: string;
  memberId: string;
  memberName: string;
  memberAvatar: string;
  memberRole: string;
  ruleId: string;
  ruleName: string;
  amount: number;
  reason: string;
  status: "pending" | "processing" | "success" | "appealing" | "revoked";
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  description: string;
  category: string;
  createdAt: string;
}

export interface GroupAccount {
  id: string;
  name: string;
  balance: number;
  members: number;
  trend: string;
  icon: string;
}

export interface Approval {
  id: string;
  applicant: string;
  applicantAvatar: string;
  title: string;
  amount: number;
  purpose: string;
  category: string;
  aiRisk: "low" | "medium" | "high";
  aiChecks: AiCheck[];
  votes: Vote[];
  status: "pending" | "voting" | "approved" | "rejected" | "paid";
  createdAt: string;
}

export interface AiCheck {
  key: string;
  label: string;
  description: string;
  passed: boolean;
}

export interface Vote {
  memberId: string;
  memberName: string;
  memberAvatar: string;
  vote: "agree" | "disagree";
  time: string;
}

export interface ChatMessage {
  id: number;
  sender: string;
  avatar: string;
  role?: string;
  content: string;
  time: string;
  type: "system" | "normal" | "rule";
  isRule?: boolean;
}

export interface GroupInfo {
  id: number;
  name: string;
  members: number;
  unread: number;
  pinned: boolean;
  active: boolean;
  avatar: string;
}

export interface RiskAlert {
  level: "high" | "medium" | "low";
  title: string;
  description: string;
  action: string;
}

export interface KpiData {
  label: string;
  value: number;
  unit: string;
  prefix?: string;
  trend: string;
  trendDir: "up" | "down" | "alert";
}

export type NavItem = {
  name: string;
  href: string;
  icon: string;
  badge?: number;
};
