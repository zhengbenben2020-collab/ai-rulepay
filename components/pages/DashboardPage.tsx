"use client";

// ============================================================
// AI RulePay - Dashboard Page (Refactored)
// Uses centralized mock data, shared components, lucide icons
// ============================================================

import {
  Activity, Target, Zap, Database, ClipboardCheck,
  TrendingUp, ArrowUp, ArrowDown, AlertTriangle,
  Brain, Clock, Bell, Shield, Layers,
} from "lucide-react";
import { KpiCard, SectionHeader } from "@/components/shared";
import { PageHeader } from "@/components/layout";
import { KPI_DATA, CHART_DATA, TEAM_PERFORMANCE, RISK_ALERTS } from "@/lib/mock-data";
import { THEME_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useAnimatedValue } from "@/hooks";
import { useState, useEffect } from "react";

const KPI_ICONS = [<Activity key="a" size={18} />, <Target key="t" size={18} />, <Zap key="z" size={18} />, <Database key="d" size={18} />, <ClipboardCheck key="c" size={18} />];
const KPI_COLORS = ["blue", "emerald", "amber", "purple", "red"] as const;

export default function DashboardPage() {
  const [chartsVisible, setChartsVisible] = useState(false);
  useEffect(() => { setTimeout(() => setChartsVisible(true), 600); }, []);

  return (
    <div className="min-h-screen">
      <PageHeader
        title="AI RulePay Dashboard"
        subtitle="Intelligent Governance · CEO 驾驶舱"
        badge={{ label: "实时监控", variant: "success" }}
      />

      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-5 gap-4">
          {KPI_DATA.map((kpi, i) => (
            <KpiCard
              key={kpi.label}
              {...kpi}
              icon={KPI_ICONS[i]}
              color={KPI_COLORS[i]}
            />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-12 gap-6">
          {/* Execution Trend */}
          <div className="col-span-5 p-5 rounded-2xl border border-white/5 bg-surface-card/50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold">执行率趋势</h3>
                <p className="text-[10px] text-slate-400">近7周团队整体执行率</p>
              </div>
              <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/10 text-[10px] text-emerald-400">
                <TrendingUp size={12} /> 上升趋势
              </span>
            </div>
            <BarChart data={CHART_DATA.weeklyExecution} labels={CHART_DATA.weeklyLabels} visible={chartsVisible} />
          </div>

          {/* Revenue Chart */}
          <div className="col-span-4 p-5 rounded-2xl border border-white/5 bg-surface-card/50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold">收支趋势</h3>
                <p className="text-[10px] text-slate-400">月度收入与支出对比</p>
              </div>
            </div>
            <DualLineChart income={CHART_DATA.monthlyIncome} expense={CHART_DATA.monthlyExpense} visible={chartsVisible} />
          </div>

          {/* Team Performance */}
          <div className="col-span-3 p-5 rounded-2xl border border-white/5 bg-surface-card/50">
            <h3 className="text-sm font-semibold mb-4">团队执行力</h3>
            <div className="space-y-4">
              {TEAM_PERFORMANCE.map((team) => (
                <TeamBar key={team.name} team={team} visible={chartsVisible} />
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights + Risks */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 p-5 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
            <div className="flex items-center gap-2 mb-4">
              <Brain size={18} className="text-blue-400" />
              <h3 className="text-sm font-semibold">AI 智能洞察</h3>
            </div>
            <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 mb-3">
              <div className="text-xs font-semibold mb-1">测试组需要关注</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">测试组连续三周执行率最低（78%），低于团队平均15个百分点。</p>
              <p className="text-[10px] text-blue-300 mt-2">建议：与测试组Lead沟通了解障碍，考虑调整检查频率。</p>
            </div>
            <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
              <div className="text-xs font-semibold mb-1">扣款金额异常增长</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">本月扣款总额较上月增长32%。</p>
              <p className="text-[10px] text-blue-300 mt-2">建议：审查近期新增规则的合理性。</p>
            </div>
          </div>

          <div className="col-span-4 p-5 rounded-2xl border border-white/5 bg-surface-card/50">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={16} className="text-amber-400" />
              <h3 className="text-sm font-semibold">风险提示</h3>
            </div>
            <div className="space-y-3">
              {RISK_ALERTS.map((alert, i) => (
                <RiskAlertItem key={i} alert={alert} />
              ))}
            </div>
          </div>

          <div className="col-span-3 p-5 rounded-2xl border border-white/5 bg-surface-card/50">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={14} className="text-slate-400" />
              <h3 className="text-sm font-semibold">最近动态</h3>
            </div>
            <div className="space-y-3 text-[11px]">
              <ActivityLine icon={<Zap size={12} />} color="red" text="王五 · 周报违规扣款 ¥50" time="10分钟前" />
              <ActivityLine icon={<Zap size={12} />} color="red" text="赵六 · 周报违规扣款 ¥50" time="10分钟前" />
              <ActivityLine icon={<Shield size={12} />} color="blue" text="新规则生效: Code Review" time="3小时前" />
              <ActivityLine icon={<Database size={12} />} color="purple" text="团建经费 ¥500 已放款" time="4小时前" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Local Sub Components ---

function BarChart({ data, labels, visible }: { data: number[]; labels: string[]; visible: boolean }) {
  const max = Math.max(...data);
  return (
    <div className={cn("h-40 flex items-end gap-2 transition-opacity duration-500", visible ? "opacity-100" : "opacity-0")}>
      {data.map((val, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <span className="text-[9px] text-slate-400">{val}%</span>
          <div className="w-full relative h-[120px]">
            <div
              className={cn("absolute bottom-0 w-full rounded-t-md transition-all duration-700",
                val < 88 ? "bg-gradient-to-t from-red-500/80 to-red-400/60" : "bg-gradient-to-t from-blue-500/80 to-cyan-400/60"
              )}
              style={{ height: visible ? `${(val / max) * 100}%` : "0%", transitionDelay: `${i * 100}ms` }}
            />
          </div>
          <span className="text-[9px] text-slate-500">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function DualLineChart({ income, expense, visible }: { income: number[]; expense: number[]; visible: boolean }) {
  const max = Math.max(...income, ...expense);
  const toPath = (data: number[]) => data.map((v, i) => `${i === 0 ? "M" : "L"} ${(i / (data.length - 1)) * 100} ${100 - (v / max) * 80 - 10}`).join(" ");
  const toArea = (data: number[]) => `${toPath(data)} L 100 100 L 0 100 Z`;
  return (
    <div className={cn("h-32 transition-opacity duration-500", visible ? "opacity-100" : "opacity-0")}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className={visible ? "animate-chart-reveal" : ""}>
        <defs>
          <linearGradient id="ig" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity="0.2" /><stop offset="100%" stopColor="#10b981" stopOpacity="0" /></linearGradient>
          <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f87171" stopOpacity="0.15" /><stop offset="100%" stopColor="#f87171" stopOpacity="0" /></linearGradient>
        </defs>
        <path d={toArea(income)} fill="url(#ig)" />
        <path d={toArea(expense)} fill="url(#eg)" />
        <path d={toPath(income)} fill="none" stroke="#10b981" strokeWidth="0.8" />
        <path d={toPath(expense)} fill="none" stroke="#f87171" strokeWidth="0.8" strokeDasharray="2 1" />
      </svg>
    </div>
  );
}

function TeamBar({ team, visible }: { team: { name: string; rate: number; tasks: number; color: string }; visible: boolean }) {
  const colorBar: Record<string, string> = { blue: "from-blue-500 to-blue-400", cyan: "from-cyan-500 to-cyan-400", purple: "from-purple-500 to-purple-400", red: "from-red-500 to-red-400" };
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium">{team.name}</span>
        <span className={cn("text-xs font-bold", team.rate < 85 ? "text-red-400" : "text-emerald-400")}>{team.rate}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-1000", colorBar[team.color])} style={{ width: visible ? `${team.rate}%` : "0%" }} />
      </div>
    </div>
  );
}

function RiskAlertItem({ alert }: { alert: { level: string; title: string; description: string; action: string } }) {
  const l: Record<string, string> = { high: "bg-red-500/5 border-red-500/10", medium: "bg-amber-500/5 border-amber-500/10", low: "bg-blue-500/5 border-blue-500/10" };
  const d: Record<string, string> = { high: "bg-red-400", medium: "bg-amber-400", low: "bg-blue-400" };
  return (
    <div className={cn("p-3 rounded-xl border", l[alert.level])}>
      <div className="flex items-start gap-2">
        <span className={cn("w-2 h-2 rounded-full mt-1 flex-shrink-0", d[alert.level])} />
        <div>
          <div className="text-xs font-medium mb-0.5">{alert.title}</div>
          <div className="text-[10px] text-slate-400">{alert.description}</div>
          <div className="text-[10px] text-blue-400 mt-1 flex items-center gap-1"><Zap size={10} />{alert.action}</div>
        </div>
      </div>
    </div>
  );
}

function ActivityLine({ icon, color, text, time }: { icon: React.ReactNode; color: string; text: string; time: string }) {
  const bgMap: Record<string, string> = { red: "bg-red-500/10 text-red-400", blue: "bg-blue-500/10 text-blue-400", purple: "bg-purple-500/10 text-purple-400" };
  return (
    <div className="flex items-start gap-2.5">
      <div className={cn("w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0", bgMap[color])}>{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="text-slate-300 leading-tight">{text}</div>
        <div className="text-[9px] text-slate-600 mt-0.5">{time}</div>
      </div>
    </div>
  );
}
