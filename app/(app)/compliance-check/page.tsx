"use client";

import { useState, useEffect } from "react";
import {
  ScanSearch, Users, Check, X, Clock, FileText, AlertTriangle,
  Activity, Target, Zap, Eye, Brain, ArrowRight,
} from "lucide-react";

const MEMBERS = [
  { id: 1, name: "张三", avatar: "👨‍💻", role: "前端开发", status: "completed", score: 92, lastUpdate: "2024-03-14 16:30", docTitle: "第11周工作周报 - 支付流程优化", details: { progress: true, achievement: true, risk: true, nextPlan: true }, deductions: [] },
  { id: 2, name: "李四", avatar: "👩‍💻", role: "后端开发", status: "completed", score: 88, lastUpdate: "2024-03-14 17:45", docTitle: "第11周工作周报 - 订单接口重构", details: { progress: true, achievement: true, risk: true, nextPlan: false }, deductions: [{ reason: "下周计划不够具体", points: -12 }] },
  { id: 3, name: "王五", avatar: "👨‍🔧", role: "测试工程师", status: "failed", score: 18, lastUpdate: "—", docTitle: "未检测到周报文档", details: { progress: false, achievement: false, risk: false, nextPlan: false }, deductions: [{ reason: "缺少成果描述", points: -30 }, { reason: "缺少风险分析", points: -25 }, { reason: "缺少下周计划", points: -15 }, { reason: "缺少本周进度", points: -12 }] },
  { id: 4, name: "赵六", avatar: "👩‍🎨", role: "UI设计师", status: "failed", score: 35, lastUpdate: "2024-03-13 09:20", docTitle: "第11周工作周报 - 设计稿交付（草稿）", details: { progress: true, achievement: false, risk: false, nextPlan: false }, deductions: [{ reason: "缺少成果描述", points: -25 }, { reason: "缺少风险分析", points: -20 }, { reason: "内容不完整（草稿状态）", points: -20 }] },
];
const LOGS = [
  { time: "14:00:01", action: "启动周报合规检查引擎", type: "info" },
  { time: "14:00:03", action: "扫描成员列表... 共4人", type: "info" },
  { time: "14:00:05", action: "扫描张三文档... 最后编辑 3月14日 16:30", type: "success" },
  { time: "14:00:07", action: "扫描李四文档... 最后编辑 3月14日 17:45", type: "success" },
  { time: "14:00:09", action: "扫描王五文档... 未找到更新记录", type: "error" },
  { time: "14:00:11", action: "扫描赵六文档... 内容为草稿状态", type: "warning" },
  { time: "14:00:18", action: "检查完成 · 违规 2人 · 即将触发自动扣款", type: "error" },
];
const DIMS = [{ name: "本周进度", key: "progress", weight: 25 }, { name: "成果描述", key: "achievement", weight: 30 }, { name: "风险分析", key: "risk", weight: 25 }, { name: "下周计划", key: "nextPlan", weight: 20 }];

type Member = typeof MEMBERS[number];

export default function ComplianceCheckPage() {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<typeof LOGS>([]);
  const [visMembers, setVisMembers] = useState<number[]>([]);
  const [selected, setSelected] = useState<Member | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      let p = 0;
      const pv = setInterval(() => { p += 2; if (p >= 100) { p = 100; clearInterval(pv); } setProgress(p); }, 80);
      LOGS.forEach((l, i) => setTimeout(() => setLogs(prev => [...prev, l]), i * 500));
      MEMBERS.forEach((m, i) => setTimeout(() => setVisMembers(prev => [...prev, m.id]), 2000 + i * 700));
      setTimeout(() => setSelected(MEMBERS[2]), 5500);
    }, 800);
    return () => clearTimeout(t);
  }, []);

  const completed = MEMBERS.filter(m => m.status === "completed").length;
  const failed = MEMBERS.filter(m => m.status === "failed").length;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-xl">
        <div className="px-6 h-14 flex items-center justify-between">
          <div><h2 className="text-sm font-bold">AI Compliance Check</h2><p className="text-[10px] text-slate-400">智能合规检查引擎</p></div>
          <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${progress >= 100 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-blue-500/10 border-blue-500/20 text-blue-400"}`}>{progress >= 100 ? <Check size={14} /> : <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>}{progress >= 100 ? "检查完成" : "扫描中..."}</span>
        </div>
      </header>

      <div className="p-6 space-y-6">
        <div className="p-4 rounded-2xl bg-[#0d1321]/50 border border-white/5">
          <div className="flex items-center justify-between mb-2"><div className="flex items-center gap-2 text-sm"><Activity size={16} /><span className="font-medium">扫描进度</span></div><span className="text-sm text-slate-400">{Math.round(progress)}%</span></div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-300" style={{ width: `${progress}%` }}></div></div>
          <div className="flex items-center gap-4 mt-2 text-[10px] text-slate-500"><span>规则: 周报更新</span><span>·</span><span>截止: 周五 18:00</span><span>·</span><span>处罚: ¥50/人</span></div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <StatCard label="总人数" value="4" sub="检查范围" icon={<Users size={18} />} color="blue" active={progress > 10} />
          <StatCard label="已完成" value={String(completed)} sub="合规通过" icon={<Check size={18} />} color="emerald" active={progress > 50} />
          <StatCard label="未完成" value={String(failed)} sub="触发处罚" icon={<X size={18} />} color="red" active={progress > 75} />
          <StatCard label="合规率" value="50%" sub="本次检查" icon={<Target size={18} />} color="amber" active={progress >= 100} />
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-4"><Users size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">成员检查状态</span></div>
              <div className="grid grid-cols-2 gap-4">
                {MEMBERS.map(m => {
                  const vis = visMembers.includes(m.id); const isC = m.status === "completed";
                  return (
                    <div key={m.id} onClick={() => setSelected(m)} className={`relative p-4 rounded-xl border cursor-pointer transition-all duration-500 ${!vis ? "opacity-0 translate-y-4" : selected?.id === m.id ? (isC ? "bg-emerald-500/5 border-emerald-500/30" : "bg-red-500/5 border-red-500/30") : isC ? "bg-white/[0.02] border-emerald-500/20 hover:bg-emerald-500/5" : "bg-white/[0.02] border-red-500/20 hover:bg-red-500/5"}`}>
                      <div className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center ${isC ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>{isC ? <Check size={14} /> : <X size={14} />}</div>
                      <div className="flex items-center gap-3 mb-3"><div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${isC ? "bg-emerald-500/10" : "bg-red-500/10"}`}>{m.avatar}</div><div><div className="text-sm font-semibold">{m.name}</div><div className="text-[10px] text-slate-400">{m.role}</div></div></div>
                      <div className="flex items-center gap-3 mb-3"><ScoreRing score={m.score} /><div><div className="text-xs text-slate-400">AI评分</div><div className={`text-lg font-bold ${m.score >= 80 ? "text-emerald-400" : m.score >= 60 ? "text-amber-400" : "text-red-400"}`}>{m.score}<span className="text-xs text-slate-500 ml-0.5">/100</span></div></div></div>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500"><FileText size={12} /><span className="truncate">{m.docTitle}</span></div>
                      <div className={`mt-3 px-3 py-1.5 rounded-lg text-center text-[11px] font-medium ${isC ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>{isC ? "✓ 合规通过" : "✗ 未通过 · 触发处罚"}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4"><Activity size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">扫描日志</span></div>
              <div className="rounded-2xl border border-white/5 bg-[#0d1321]/50 p-4 max-h-56 overflow-y-auto">
                <div className="space-y-2 font-mono">
                  {logs.map((l, i) => {
                    const cm: Record<string, string> = { info: "text-slate-400", success: "text-emerald-400", warning: "text-amber-400", error: "text-red-400" };
                    const dm: Record<string, string> = { info: "bg-slate-400", success: "bg-emerald-400", warning: "bg-amber-400", error: "bg-red-400" };
                    return <div key={i} className="flex items-start gap-2 animate-fade-in"><span className="text-[10px] text-slate-600 flex-shrink-0 mt-0.5">{l.time}</span><span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${dm[l.type]}`}></span><span className={`text-xs ${cm[l.type]}`}>{l.action}</span></div>;
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-5">
            <div className="flex items-center gap-2 mb-4"><Brain size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">AI 评分详情</span></div>
            {!selected ? (
              <div className="rounded-2xl border border-white/5 bg-[#0d1321]/50 h-[500px] flex flex-col items-center justify-center"><Eye size={32} className="mb-3 text-slate-500" /><p className="text-sm text-slate-400">点击成员查看AI评分详情</p></div>
            ) : (
              <div className="rounded-2xl border border-white/5 bg-[#0d1321]/50 overflow-hidden animate-fade-in">
                <div className={`px-5 py-4 border-b border-white/5 ${selected.status === "completed" ? "bg-emerald-500/5" : "bg-red-500/5"}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${selected.status === "completed" ? "bg-emerald-500/10" : "bg-red-500/10"}`}>{selected.avatar}</div>
                    <div className="flex-1"><div className="flex items-center gap-2"><h3 className="text-base font-bold">{selected.name}</h3><span className={`px-2 py-0.5 rounded-md text-[10px] ${selected.status === "completed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>{selected.status === "completed" ? "合规" : "违规"}</span></div><p className="text-xs text-slate-400">{selected.role}</p></div>
                    <div className="text-right"><div className={`text-2xl font-bold ${selected.score >= 80 ? "text-emerald-400" : selected.score >= 60 ? "text-amber-400" : "text-red-400"}`}>{selected.score}</div><div className="text-[10px] text-slate-500">/ 100 分</div></div>
                  </div>
                </div>
                <div className="px-5 py-4 border-b border-white/5">
                  <div className="text-xs text-slate-400 mb-3">评分维度</div>
                  <div className="space-y-3">
                    {DIMS.map(d => {
                      const passed = selected.details[d.key as keyof typeof selected.details];
                      return <div key={d.key} className="flex items-center gap-3"><div className={`w-5 h-5 rounded-md flex items-center justify-center ${passed ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>{passed ? <Check size={14} /> : <X size={14} />}</div><div className="flex-1"><div className="flex items-center justify-between"><span className="text-xs font-medium">{d.name}</span><span className="text-[10px] text-slate-500">权重 {d.weight}%</span></div><div className="mt-1 h-1 rounded-full bg-white/5 overflow-hidden"><div className={`h-full rounded-full ${passed ? "bg-emerald-400" : "bg-red-400/30"}`} style={{ width: passed ? "100%" : "0%" }}></div></div></div></div>;
                    })}
                  </div>
                </div>
                {selected.deductions.length > 0 && (
                  <div className="px-5 py-4 border-b border-white/5">
                    <div className="flex items-center gap-1.5 text-xs text-red-400 mb-3"><AlertTriangle size={14} /><span className="font-medium">扣分原因</span></div>
                    <div className="space-y-2">{selected.deductions.map((d, i) => <div key={i} className="flex items-center justify-between px-3 py-2 rounded-lg bg-red-500/5 border border-red-500/10"><span className="text-xs text-slate-300">{d.reason}</span><span className="text-xs font-bold text-red-400">{d.points}</span></div>)}</div>
                  </div>
                )}
                <div className="px-5 py-4 border-b border-white/5">
                  <div className="text-xs text-slate-400 mb-2">文档信息</div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5"><div className="flex items-center gap-2 mb-1"><FileText size={14} /><span className="text-xs font-medium">{selected.docTitle}</span></div><div className="text-[10px] text-slate-500">最后更新: {selected.lastUpdate}</div></div>
                </div>
                {selected.status !== "completed" && (
                  <div className="px-5 py-4"><button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-sm font-medium shadow-lg shadow-red-500/20"><Zap size={14} /> 发起自动扣款 · ¥50 <ArrowRight size={16} /></button></div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, icon, color, active }: { label: string; value: string; sub: string; icon: React.ReactNode; color: string; active: boolean }) {
  const m: Record<string, { bg: string; border: string; text: string }> = {
    blue: { bg: "from-blue-500/10 to-blue-600/5", border: "border-blue-500/20", text: "text-blue-400" },
    emerald: { bg: "from-emerald-500/10 to-emerald-600/5", border: "border-emerald-500/20", text: "text-emerald-400" },
    red: { bg: "from-red-500/10 to-red-600/5", border: "border-red-500/20", text: "text-red-400" },
    amber: { bg: "from-amber-500/10 to-amber-600/5", border: "border-amber-500/20", text: "text-amber-400" },
  };
  const c = m[color];
  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${c.bg} border ${c.border} shadow-lg transition-all duration-500 ${active ? "opacity-100 translate-y-0" : "opacity-30 translate-y-2"}`}>
      <div className="flex items-center justify-between mb-3"><span className="text-xs text-slate-400">{label}</span><div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${c.text}`}>{icon}</div></div>
      <div className={`text-3xl font-bold ${c.text} mb-1`}>{value}</div><div className="text-[10px] text-slate-500">{sub}</div>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const size = 44, radius = (size - 6) / 2, circ = 2 * Math.PI * radius, offset = circ - (score / 100) * circ;
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <svg width={size} height={size} className="flex-shrink-0 -rotate-90"><circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" /><circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 1s ease-out" }} /></svg>
  );
}
