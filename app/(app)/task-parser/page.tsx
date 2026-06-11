"use client";

import { useState, useEffect } from "react";
import {
  Brain, MessageSquare, Target, Shield, Users, Clock, DollarSign,
  FileText, Check, Zap, Sparkles,
} from "lucide-react";

const STEPS = [
  { id: 1, title: "群消息接收", subtitle: "Message Received", icon: MessageSquare, color: "blue", detail: "请大家周五18:00前更新周报。未完成自动贡献50元团建基金。" },
  { id: 2, title: "任务识别", subtitle: "Task Recognition", icon: Target, color: "purple", detail: "识别到任务关键词：「更新周报」" },
  { id: 3, title: "规则识别", subtitle: "Rule Extraction", icon: Shield, color: "amber", detail: "截止时间：周五18:00 | 处罚：50元" },
  { id: 4, title: "责任人识别", subtitle: "Assignee Detection", icon: Users, color: "emerald", detail: "「大家」→ 项目组全体成员（28人）" },
];
const THINKING = ["分析消息语义结构...", "提取时间实体...", "识别金额信息...", "匹配规则模板...", "确定责任主体...", "计算置信度...", "生成结构化规则..."];
const RESULT = [
  { key: "taskName", label: "任务名称", value: "周报更新", icon: FileText, color: "blue" },
  { key: "deadline", label: "截止时间", value: "周五 18:00", icon: Clock, color: "purple" },
  { key: "penalty", label: "处罚金额", value: "¥50.00", icon: DollarSign, color: "red" },
  { key: "assignee", label: "责任人", value: "全员（28人）", icon: Users, color: "emerald" },
];
const HISTORY = [
  { name: "周报更新", deadline: "每周五 18:00", amount: 50, status: "active", confidence: 96 },
  { name: "OKR季度更新", deadline: "每季度末", amount: 100, status: "active", confidence: 92 },
  { name: "Code Review", deadline: "每日 20:00", amount: 30, status: "active", confidence: 88 },
  { name: "会议纪要输出", deadline: "会后2小时", amount: 20, status: "paused", confidence: 85 },
];
const COLOR: Record<string, { bg: string; border: string; text: string }> = {
  blue: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400" },
  purple: { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400" },
  red: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400" },
};

export default function TaskParserPage() {
  const [step, setStep] = useState(-1);
  const [thinking, setThinking] = useState(false);
  const [thinkIdx, setThinkIdx] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [fields, setFields] = useState<string[]>([]);

  useEffect(() => {
    const start = setTimeout(() => {
      let s = 0;
      const iv = setInterval(() => {
        if (s < STEPS.length) { setStep(s); setThinking(true); s++; }
        else {
          clearInterval(iv);
          setTimeout(() => {
            setThinking(false); setShowResult(true);
            ["taskName", "deadline", "penalty", "assignee"].forEach((f, i) => setTimeout(() => setFields(p => [...p, f]), i * 400));
          }, 800);
        }
      }, 1800);
    }, 1000);
    return () => clearTimeout(start);
  }, []);

  useEffect(() => {
    if (!thinking) return;
    const iv = setInterval(() => setThinkIdx(p => (p + 1) % THINKING.length), 600);
    return () => clearInterval(iv);
  }, [thinking]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-xl">
        <div className="px-6 h-14 flex items-center justify-between">
          <div><h2 className="text-sm font-bold">AI Task Parser</h2><p className="text-[10px] text-slate-400">智能规则解析引擎</p></div>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-emerald-500/10 border-emerald-500/20 text-emerald-400 text-xs"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>引擎运行中</span>
        </div>
      </header>

      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-4"><Sparkles size={16} className="text-blue-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">原始消息</span></div>
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-white/5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-lg flex-shrink-0">👨‍💼</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2"><span className="font-semibold text-sm">陈志远</span><span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-[10px] text-amber-400 border border-amber-500/20">技术总监</span><span className="text-xs text-slate-500">09:32</span></div>
                <p className="text-base text-slate-200 leading-relaxed">请大家<HL color="blue" active={step >= 0}>周五18:00前</HL>更新<HL color="purple" active={step >= 1}>周报</HL>。未完成自动贡献<HL color="red" active={step >= 2}>50元</HL>团建基金。</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5">
            <div className="flex items-center gap-2 mb-4"><Zap size={16} className="text-amber-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">解析流程</span></div>
            <div className="space-y-4">
              {STEPS.map((s, i) => {
                const c = COLOR[s.color]; const Icon = s.icon;
                const active = step === i, done = step > i;
                return (
                  <div key={s.id} className={`p-4 rounded-xl border transition-all duration-500 ${active ? `${c.bg} ${c.border}` : done ? "bg-white/[0.02] border-white/5" : "bg-white/[0.01] border-white/5 opacity-50"}`}>
                    <div className="flex items-center justify-between mb-1">
                      <div><h4 className={`text-sm font-semibold ${active || done ? "text-white" : "text-slate-400"}`}>{s.title}</h4><p className="text-[10px] text-slate-500">{s.subtitle}</p></div>
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${active ? c.bg + " " + c.text : "bg-white/5 text-slate-500"}`}>{done ? <Check size={14} /> : <Icon size={14} />}</div>
                    </div>
                    {(active || done) && <div className={`mt-2 pt-2 border-t border-white/5 text-xs ${c.text} font-medium`}>{s.detail}</div>}
                  </div>
                );
              })}
            </div>
            {thinking && (
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 border border-blue-500/20">
                <div className="flex items-center gap-3">
                  <div className="relative"><div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center"><Brain size={16} /></div><span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-blue-400 animate-ping"></span></div>
                  <div className="flex-1"><div className="text-xs text-blue-400 font-medium mb-1">AI 正在思考</div><div className="text-sm text-slate-300">{THINKING[thinkIdx]}</div></div>
                  <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "0ms" }}></span><span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "150ms" }}></span><span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "300ms" }}></span></div>
                </div>
              </div>
            )}
          </div>

          <div className="col-span-7">
            <div className="flex items-center gap-2 mb-4"><Shield size={16} className="text-emerald-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">解析结果</span></div>
            {!showResult ? (
              <div className="h-[380px] rounded-2xl border border-white/5 bg-[#0d1321]/50 flex flex-col items-center justify-center">
                {step < 0 ? <div className="text-center opacity-50"><Brain size={40} className="mx-auto mb-3" /><p className="text-sm text-slate-400">等待解析引擎启动...</p></div> :
                <div className="text-center"><div className="relative w-20 h-20 mx-auto mb-6"><div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 animate-pulse"></div><div className="absolute inset-2 rounded-xl bg-[#0d1321] flex items-center justify-center"><Brain size={24} /></div></div><p className="text-sm text-slate-300 mb-2">AI 正在解析规则结构</p><p className="text-xs text-slate-500">第 {step + 1} / {STEPS.length} 步</p></div>}
              </div>
            ) : (
              <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#0d1321] to-[#111827] overflow-hidden animate-fade-in">
                <div className="px-6 py-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center"><Shield size={18} /></div><div><h3 className="text-sm font-bold">Rule Card #004</h3><p className="text-[10px] text-slate-400">结构化规则 · 自动生成</p></div></div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-400 font-medium flex items-center gap-1"><Check size={12} />解析完成</span>
                </div>
                <div className="p-6 space-y-4">
                  {RESULT.map((item, i) => {
                    const vis = fields.includes(item.key); const c = COLOR[item.color]; const Icon = item.icon;
                    return (
                      <div key={item.key} className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${vis ? `${c.bg} ${c.border}` : "bg-white/[0.02] border-white/5 opacity-30"}`} style={{ transitionDelay: `${i * 100}ms` }}>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${vis ? c.bg + " " + c.text : "bg-white/5 text-slate-500"}`}><Icon size={18} /></div>
                        <div className="flex-1"><div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">{item.label}</div><div className={`text-lg font-bold ${vis ? "text-white" : "text-slate-500"}`}>{vis ? item.value : "---"}</div></div>
                        {vis && <Check size={16} className={c.text} />}
                      </div>
                    );
                  })}
                </div>
                <div className="px-6 py-4 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-slate-400"><span className="flex items-center gap-1"><Clock size={14} /> 解析耗时 1.2s</span><span className="flex items-center gap-1"><Target size={14} /> 置信度 96%</span></div>
                  <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-xs font-medium shadow-lg shadow-blue-500/20">确认生效 →</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4"><FileText size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">已生效规则</span></div>
          <div className="rounded-2xl border border-white/5 bg-[#0d1321]/50 overflow-hidden">
            <table className="w-full">
              <thead><tr className="border-b border-white/5">{["规则名称", "截止时间", "处罚金额", "置信度", "状态"].map(h => <th key={h} className="text-left px-6 py-3 text-[11px] text-slate-400 font-medium uppercase tracking-wider">{h}</th>)}</tr></thead>
              <tbody>
                {HISTORY.map((r, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-400"></div><span className="text-sm font-medium">{r.name}</span></div></td>
                    <td className="px-6 py-4 text-sm text-slate-300">{r.deadline}</td>
                    <td className="px-6 py-4"><span className="text-sm font-semibold text-red-400">¥{r.amount}</span></td>
                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-16 h-1.5 rounded-full bg-white/5 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" style={{ width: `${r.confidence}%` }} /></div><span className="text-xs text-slate-400">{r.confidence}%</span></div></td>
                    <td className="px-6 py-4"><span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium ${r.status === "active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-slate-500/10 text-slate-400 border border-slate-500/20"}`}><span className={`w-1.5 h-1.5 rounded-full ${r.status === "active" ? "bg-emerald-400" : "bg-slate-500"}`}></span>{r.status === "active" ? "执行中" : "已暂停"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function HL({ children, color, active }: { children: React.ReactNode; color: string; active: boolean }) {
  const map: Record<string, string> = { blue: "bg-blue-500/20 text-blue-300 border-blue-500/40", purple: "bg-purple-500/20 text-purple-300 border-purple-500/40", red: "bg-red-500/20 text-red-300 border-red-500/40" };
  return <span className={`inline-block px-1.5 py-0.5 rounded-md border transition-all duration-500 ${active ? map[color] : "border-transparent"}`}>{children}</span>;
}
