"use client";

import { useState, useEffect } from "react";
import {
  Activity, Target, Zap, Database, ClipboardCheck, TrendingUp,
  ArrowUp, AlertTriangle, Brain, Clock, Shield,
} from "lucide-react";

const KPI_DATA = [
  { label: "本月任务数", value: 53, unit: "个", trend: "+8", trendDir: "up", icon: Activity, color: "blue" },
  { label: "执行率", value: 92, unit: "%", trend: "+3.2%", trendDir: "up", icon: Target, color: "emerald" },
  { label: "自动扣款金额", value: 850, unit: "元", prefix: "¥", trend: "+32%", trendDir: "up", icon: Zap, color: "amber" },
  { label: "基金余额", value: 3500, unit: "元", prefix: "¥", trend: "+12%", trendDir: "up", icon: Database, color: "purple" },
  { label: "待审批支出", value: 2, unit: "笔", trend: "需处理", trendDir: "alert", icon: ClipboardCheck, color: "red" },
] as const;

const WEEKLY = [88, 91, 85, 93, 90, 94, 92];
const WEEKLY_LABELS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7"];
const INCOME = [420, 580, 390, 650, 520, 780, 610, 720, 850];
const EXPENSE = [280, 350, 200, 420, 300, 500, 380, 450, 380];
const TEAMS = [
  { name: "产品组", rate: 96, color: "blue" },
  { name: "前端组", rate: 94, color: "cyan" },
  { name: "后端组", rate: 91, color: "purple" },
  { name: "测试组", rate: 78, color: "red" },
];
const RISKS = [
  { level: "high", title: "测试组连续三周执行率最低", desc: "当前78%，低于团队平均15个百分点", action: "建议优化任务管理" },
  { level: "medium", title: "本月扣款金额较上月增长32%", desc: "异常增长可能需要调整规则力度", action: "建议审查规则设置" },
  { level: "low", title: "2笔支出申请待审批超24小时", desc: "可能影响团队活动正常开展", action: "建议尽快处理" },
];

const COLOR_MAP: Record<string, { bg: string; border: string; text: string }> = {
  blue: { bg: "from-blue-500/10 to-blue-600/5", border: "border-blue-500/20", text: "text-blue-400" },
  emerald: { bg: "from-emerald-500/10 to-emerald-600/5", border: "border-emerald-500/20", text: "text-emerald-400" },
  amber: { bg: "from-amber-500/10 to-amber-600/5", border: "border-amber-500/20", text: "text-amber-400" },
  purple: { bg: "from-purple-500/10 to-purple-600/5", border: "border-purple-500/20", text: "text-purple-400" },
  red: { bg: "from-red-500/10 to-red-600/5", border: "border-red-500/20", text: "text-red-400" },
};

function useCounter(target: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let f = 0; const total = 50;
    const i = setInterval(() => { f++; const p = 1 - Math.pow(1 - f / total, 3); setV(Math.round(target * p)); if (f >= total) clearInterval(i); }, 16);
    return () => clearInterval(i);
  }, [target]);
  return v;
}

export default function DashboardPage() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 400); return () => clearTimeout(t); }, []);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-xl">
        <div className="px-6 h-14 flex items-center justify-between">
          <div><h2 className="text-sm font-bold">AI RulePay Dashboard</h2><p className="text-[10px] text-slate-400">Intelligent Governance · CEO 驾驶舱</p></div>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-emerald-500/10 border-emerald-500/20 text-emerald-400 text-xs"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>实时监控</span>
        </div>
      </header>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-5 gap-4">
          {KPI_DATA.map((k) => <KpiCard key={k.label} kpi={k} />)}
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center justify-between mb-4">
              <div><h3 className="text-sm font-semibold">执行率趋势</h3><p className="text-[10px] text-slate-400">近7周团队整体执行率</p></div>
              <span className="flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/10 text-[10px] text-emerald-400"><TrendingUp size={12} /> 上升趋势</span>
            </div>
            <div className="h-40 flex items-end gap-2">
              {WEEKLY.map((v, i) => {
                const max = Math.max(...WEEKLY);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[9px] text-slate-400">{v}%</span>
                    <div className="w-full relative h-[120px]"><div className={`absolute bottom-0 w-full rounded-t-md transition-all duration-700 ${v < 88 ? "bg-gradient-to-t from-red-500/80 to-red-400/60" : "bg-gradient-to-t from-blue-500/80 to-cyan-400/60"}`} style={{ height: visible ? `${(v / max) * 100}%` : "0%", transitionDelay: `${i * 100}ms` }} /></div>
                    <span className="text-[9px] text-slate-500">{WEEKLY_LABELS[i]}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-span-4 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center justify-between mb-4"><div><h3 className="text-sm font-semibold">收支趋势</h3><p className="text-[10px] text-slate-400">月度收入与支出对比</p></div></div>
            <LineChart income={INCOME} expense={EXPENSE} visible={visible} />
          </div>

          <div className="col-span-3 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <h3 className="text-sm font-semibold mb-4">团队执行力</h3>
            <div className="space-y-4">
              {TEAMS.map((t) => (
                <div key={t.name}>
                  <div className="flex items-center justify-between mb-1.5"><span className="text-xs font-medium">{t.name}</span><span className={`text-xs font-bold ${t.rate < 85 ? "text-red-400" : "text-emerald-400"}`}>{t.rate}%</span></div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden"><div className={`h-full rounded-full bg-gradient-to-r ${t.color === "blue" ? "from-blue-500 to-blue-400" : t.color === "cyan" ? "from-cyan-500 to-cyan-400" : t.color === "purple" ? "from-purple-500 to-purple-400" : "from-red-500 to-red-400"} transition-all duration-1000`} style={{ width: visible ? `${t.rate}%` : "0%" }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 p-5 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
            <div className="flex items-center gap-2 mb-4"><Brain size={18} className="text-blue-400" /><h3 className="text-sm font-semibold">AI 智能洞察</h3></div>
            <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 mb-3">
              <div className="text-xs font-semibold mb-1">测试组需要关注</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">测试组连续三周执行率最低（78%），低于团队平均15个百分点。</p>
              <p className="text-[10px] text-blue-300 mt-2">建议：与测试组Lead沟通了解障碍，考虑调整检查频率。</p>
            </div>
            <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
              <div className="text-xs font-semibold mb-1">扣款金额异常增长</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">本月扣款总额较上月增长32%，建议审查规则设置。</p>
            </div>
          </div>

          <div className="col-span-4 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center gap-2 mb-4"><AlertTriangle size={16} className="text-amber-400" /><h3 className="text-sm font-semibold">风险提示</h3></div>
            <div className="space-y-3">
              {RISKS.map((a, i) => {
                const dot = a.level === "high" ? "bg-red-400" : a.level === "medium" ? "bg-amber-400" : "bg-blue-400";
                const bg = a.level === "high" ? "bg-red-500/5 border-red-500/10" : a.level === "medium" ? "bg-amber-500/5 border-amber-500/10" : "bg-blue-500/5 border-blue-500/10";
                return (
                  <div key={i} className={`p-3 rounded-xl border ${bg}`}>
                    <div className="flex items-start gap-2">
                      <span className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${dot}`} />
                      <div><div className="text-xs font-medium mb-0.5">{a.title}</div><div className="text-[10px] text-slate-400">{a.desc}</div><div className="text-[10px] text-blue-400 mt-1 flex items-center gap-1"><Zap size={10} />{a.action}</div></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-span-3 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center gap-2 mb-4"><Clock size={14} className="text-slate-400" /><h3 className="text-sm font-semibold">最近动态</h3></div>
            <div className="space-y-3 text-[11px]">
              <ActivityRow icon={<Zap size={12} />} color="red" text="王五 · 周报违规扣款 ¥50" time="10分钟前" />
              <ActivityRow icon={<Zap size={12} />} color="red" text="赵六 · 周报违规扣款 ¥50" time="10分钟前" />
              <ActivityRow icon={<Shield size={12} />} color="blue" text="新规则生效: Code Review" time="3小时前" />
              <ActivityRow icon={<Database size={12} />} color="purple" text="团建经费 ¥500 已放款" time="4小时前" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ kpi }: { kpi: typeof KPI_DATA[number] }) {
  const c = COLOR_MAP[kpi.color];
  const Icon = kpi.icon;
  const val = useCounter(kpi.value);
  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br border shadow-lg ${c.bg} ${c.border} relative overflow-hidden`}>
      <div className="flex items-center justify-between mb-3"><span className="text-[11px] text-slate-400 font-medium">{kpi.label}</span><div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${c.text}`}><Icon size={18} /></div></div>
      <div className="flex items-baseline gap-1 mb-2">{"prefix" in kpi && kpi.prefix && <span className="text-sm text-slate-400">{kpi.prefix}</span>}<span className="text-3xl font-bold text-white">{val.toLocaleString()}</span><span className="text-xs text-slate-400">{kpi.unit}</span></div>
      <div className={`flex items-center gap-1 text-[10px] ${kpi.trendDir === "alert" ? "text-amber-400" : "text-emerald-400"}`}>{kpi.trendDir === "alert" ? <AlertTriangle size={12} /> : <ArrowUp size={12} />}<span>{kpi.trend}</span>{kpi.trendDir !== "alert" && <span className="text-slate-500 ml-1">vs 上月</span>}</div>
    </div>
  );
}

function LineChart({ income, expense, visible }: { income: number[]; expense: number[]; visible: boolean }) {
  const max = Math.max(...income, ...expense);
  const toPath = (d: number[]) => d.map((v, i) => `${i === 0 ? "M" : "L"} ${(i / (d.length - 1)) * 100} ${100 - (v / max) * 80 - 10}`).join(" ");
  const toArea = (d: number[]) => `${toPath(d)} L 100 100 L 0 100 Z`;
  return (
    <div className={`h-32 transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ig" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity="0.2" /><stop offset="100%" stopColor="#10b981" stopOpacity="0" /></linearGradient>
          <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f87171" stopOpacity="0.15" /><stop offset="100%" stopColor="#f87171" stopOpacity="0" /></linearGradient>
        </defs>
        <path d={toArea(income)} fill="url(#ig)" /><path d={toArea(expense)} fill="url(#eg)" />
        <path d={toPath(income)} fill="none" stroke="#10b981" strokeWidth="0.8" /><path d={toPath(expense)} fill="none" stroke="#f87171" strokeWidth="0.8" strokeDasharray="2 1" />
      </svg>
    </div>
  );
}

function ActivityRow({ icon, color, text, time }: { icon: React.ReactNode; color: string; text: string; time: string }) {
  const bg = color === "red" ? "bg-red-500/10 text-red-400" : color === "blue" ? "bg-blue-500/10 text-blue-400" : "bg-purple-500/10 text-purple-400";
  return (
    <div className="flex items-start gap-2.5"><div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 ${bg}`}>{icon}</div><div className="flex-1 min-w-0"><div className="text-slate-300 leading-tight">{text}</div><div className="text-[9px] text-slate-600 mt-0.5">{time}</div></div></div>
  );
}
