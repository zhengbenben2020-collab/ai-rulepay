"use client";

import { useState, useEffect } from "react";
import {
  ClipboardCheck, Shield, Check, Vote, Send, DollarSign, Database,
  Clock, Brain, Wallet, Zap, ThumbsUp, ThumbsDown,
} from "lucide-react";

const VOTERS = [
  { name: "李四", avatar: "👩‍💻", vote: "agree" },
  { name: "王浩然", avatar: "👨‍💻", vote: "agree" },
  { name: "林小燕", avatar: "👩‍🎤", vote: "agree" },
  { name: "陈志远", avatar: "👨‍💼", vote: "agree" },
  { name: "周八", avatar: "👩‍🔬", vote: "disagree" },
  { name: "张伟", avatar: "👨‍🔧", vote: "agree" },
  { name: "孙七", avatar: "👨‍💼", vote: "agree" },
];
const AI_CHECKS = [
  { key: "budget", label: "预算检查", desc: "未超月度预算（剩余¥2,000）" },
  { key: "compliance", label: "规则合规", desc: "属于允许的支出类型" },
  { key: "duplicate", label: "重复检查", desc: "近30天无重复申请" },
  { key: "history", label: "历史参考", desc: "符合历史消费记录（上次¥450）" },
];
const PAY_FLOW = [
  { id: 1, time: "15:20:01", action: "审批通过确认" },
  { id: 2, time: "15:20:02", action: "生成支付单 #PAY-20240315-001" },
  { id: 3, time: "15:20:03", action: "资金冻结 ¥500（团队金库）" },
  { id: 4, time: "15:20:04", action: "风控校验通过" },
  { id: 5, time: "15:20:05", action: "执行转账 → 张三账户" },
  { id: 6, time: "15:20:06", action: "交易完成 · 通知群成员" },
];
const STEPS = [
  { id: 0, label: "提交申请", icon: ClipboardCheck },
  { id: 1, label: "AI风控", icon: Brain },
  { id: 2, label: "群投票", icon: Vote },
  { id: 3, label: "自动放款", icon: Send },
  { id: 4, label: "交易完成", icon: Check },
];

export default function WithdrawApprovalPage() {
  const [phase, setPhase] = useState(0);
  const [checks, setChecks] = useState<string[]>([]);
  const [voters, setVoters] = useState(0);
  const [steps, setSteps] = useState<typeof PAY_FLOW>([]);

  useEffect(() => {
    const ts: NodeJS.Timeout[] = [];
    ts.push(setTimeout(() => setPhase(1), 1500));
    ["budget", "compliance", "duplicate", "history"].forEach((c, i) => ts.push(setTimeout(() => setChecks(p => [...p, c]), 2000 + i * 600)));
    ts.push(setTimeout(() => setPhase(2), 4500));
    VOTERS.forEach((_, i) => ts.push(setTimeout(() => setVoters(i + 1), 5000 + i * 400)));
    ts.push(setTimeout(() => setPhase(3), 8500));
    PAY_FLOW.forEach((s, i) => ts.push(setTimeout(() => setSteps(p => [...p, s]), 9000 + i * 400)));
    ts.push(setTimeout(() => setPhase(4), 11500));
    return () => ts.forEach(clearTimeout);
  }, []);

  const agree = VOTERS.slice(0, voters).filter(v => v.vote === "agree").length;
  const disagree = VOTERS.slice(0, voters).filter(v => v.vote === "disagree").length;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-xl">
        <div className="px-6 h-14 flex items-center justify-between">
          <div><h2 className="text-sm font-bold">Withdraw Approval</h2><p className="text-[10px] text-slate-400">支出审批中心</p></div>
          <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${phase >= 4 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"}`}>{phase >= 4 ? <Check size={14} /> : <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>}{phase >= 4 ? "审批完成" : "审批中..."}</span>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Step Bar */}
        <div className="flex items-center justify-between px-6 py-4 rounded-2xl bg-[#0d1321]/50 border border-white/5">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.id} className="flex items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${phase > s.id ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : phase === s.id ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 shadow-lg shadow-indigo-500/20" : "bg-white/5 text-slate-500 border border-white/10"}`}>{phase > s.id ? <Check size={16} /> : <Icon size={16} />}</div>
                  <span className={`text-[10px] font-medium ${phase >= s.id ? "text-slate-200" : "text-slate-500"}`}>{s.label}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`w-20 h-px mx-3 ${phase > s.id ? "bg-emerald-500/50" : "bg-white/10"}`}></div>}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8 space-y-6">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-500/5 to-purple-500/5">
              <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400"><ClipboardCheck size={18} /></div><div><div className="text-sm font-semibold">支出申请</div><div className="text-[10px] text-slate-400">Step 1 · Application</div></div><span className="ml-auto px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400">已提交</span></div>
              <div className="grid grid-cols-4 gap-4">
                <Info label="申请事项" value="团队聚餐" icon="🍽️" /><Info label="申请金额" value="¥500" icon="💰" highlight /><Info label="申请人" value="张三" icon="👨‍💻" /><Info label="用途分类" value="团建活动" icon="🎉" />
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-slate-500 flex items-center gap-2"><Clock size={12} /> 申请时间: 2024-03-15 14:50 · 备注: 项目上线庆祝，预计8人参加</div>
            </div>

            {/* Step 2 */}
            <div className={`p-6 rounded-2xl border transition-all duration-500 ${phase >= 1 ? "border-blue-500/20 bg-gradient-to-r from-blue-500/5 to-cyan-500/5" : "border-white/5 bg-[#0d1321]/30 opacity-50"}`}>
              <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400"><Brain size={18} /></div><div><div className="text-sm font-semibold">AI 风控分析</div><div className="text-[10px] text-slate-400">Step 2 · Risk Assessment</div></div>{checks.length === 4 && <span className="ml-auto px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-medium flex items-center gap-1"><Shield size={12} />低风险 · 建议通过</span>}</div>
              <div className="space-y-3">
                {AI_CHECKS.map(item => {
                  const checked = checks.includes(item.key);
                  return <div key={item.key} className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-400 ${checked ? "bg-emerald-500/5 border-emerald-500/20" : "bg-white/[0.01] border-white/5 opacity-40"}`}><div className={`w-6 h-6 rounded-md flex items-center justify-center ${checked ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-slate-600"}`}>{checked ? <Check size={14} /> : <span className="w-2 h-2 rounded-full bg-slate-600"></span>}</div><div className="flex-1"><div className="text-xs font-medium">{item.label}</div><div className="text-[10px] text-slate-500">{item.desc}</div></div>{checked && <span className="text-[10px] text-emerald-400">PASS</span>}</div>;
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className={`p-6 rounded-2xl border transition-all duration-500 ${phase >= 2 ? "border-purple-500/20 bg-gradient-to-r from-purple-500/5 to-pink-500/5" : "border-white/5 bg-[#0d1321]/30 opacity-50"}`}>
              <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400"><Vote size={18} /></div><div><div className="text-sm font-semibold">群投票</div><div className="text-[10px] text-slate-400">Step 3 · Team Voting</div></div>{phase >= 3 && <span className="ml-auto px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-medium">审批通过 (86%)</span>}</div>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2"><div className="flex items-center gap-3"><span className="flex items-center gap-1 text-xs text-emerald-400"><ThumbsUp size={14} /> 同意 {agree}票</span><span className="flex items-center gap-1 text-xs text-red-400"><ThumbsDown size={14} /> 反对 {disagree}票</span></div><span className="text-xs text-slate-400">通过条件: &gt;50%</span></div>
                <div className="h-3 rounded-full bg-white/5 overflow-hidden flex"><div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500" style={{ width: `${(agree / 7) * 100}%` }}></div><div className="h-full bg-gradient-to-r from-red-500 to-red-400 transition-all duration-500" style={{ width: `${(disagree / 7) * 100}%` }}></div></div>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {VOTERS.map((v, i) => { const vis = i < voters; return <div key={i} className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${!vis ? "opacity-20" : v.vote === "agree" ? "bg-emerald-500/5 border border-emerald-500/20" : "bg-red-500/5 border border-red-500/20"}`}><div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm">{v.avatar}</div><span className="text-[9px] text-slate-400 truncate w-full text-center">{v.name}</span>{vis && <span className="text-[9px]">{v.vote === "agree" ? "👍" : "👎"}</span>}</div>; })}
              </div>
            </div>

            {/* Step 4 */}
            <div className={`p-6 rounded-2xl border transition-all duration-500 ${phase >= 3 ? "border-emerald-500/20 bg-gradient-to-r from-emerald-500/5 to-teal-500/5" : "border-white/5 bg-[#0d1321]/30 opacity-50"}`}>
              <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400"><Send size={18} /></div><div><div className="text-sm font-semibold">自动放款</div><div className="text-[10px] text-slate-400">Step 4 · Auto Payout</div></div>{phase >= 4 && <span className="ml-auto px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-medium flex items-center gap-1"><Check size={12} />放款成功</span>}</div>
              {phase >= 3 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between"><div><div className="text-xs text-slate-400">放款金额</div><div className="text-2xl font-bold text-emerald-400">¥500.00</div></div><div className="text-right"><div className="text-xs text-slate-400">收款人</div><div className="text-sm font-semibold">张三</div><div className="text-[10px] text-slate-500">RulePay Account</div></div></div>
                  <div className="space-y-2">{steps.map(s => <div key={s.id} className="flex items-center gap-3 p-2 rounded-lg animate-fade-in"><div className="w-5 h-5 rounded-md bg-emerald-500/20 flex items-center justify-center text-emerald-400"><Check size={14} /></div><span className="text-xs text-slate-300 flex-1">{s.action}</span><span className="text-[10px] text-slate-600 font-mono">{s.time}</span></div>)}</div>
                  {phase >= 4 && <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 animate-fade-in"><div className="flex items-center gap-3"><div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-2xl">🎉</div><div><div className="text-sm font-bold text-emerald-300">交易完成</div><div className="text-xs text-slate-400">¥500 已发放至张三账户，群内已通知</div></div></div></div>}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel */}
          <div className="col-span-4 space-y-6">
            <div className="p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-4">支付单详情</div>
              <div className="space-y-3">
                {[["支付单号", "PAY-20240315-001"], ["申请事项", "团队聚餐"], ["申请人", "张三"], ["申请金额", "¥500.00"], ["资金来源", "团队金库"], ["申请时间", "2024-03-15 14:50"], ["审批方式", "AI风控 + 群投票"]].map(([k, v], i) => <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"><span className="text-xs text-slate-500">{k}</span><span className={`text-xs font-medium ${k === "申请金额" ? "text-amber-400" : "text-slate-200"}`}>{v}</span></div>)}
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-4">资金流向</div>
              <div className="space-y-3">
                <FlowBlock label="团队金库" sub="¥2,500 → ¥2,000" icon={<Database size={16} />} color="amber" active={phase >= 3} />
                <div className="flex justify-center"><div className={`flex flex-col items-center ${phase >= 3 ? "text-emerald-400" : "text-slate-600"}`}><span className="text-[9px]">¥500</span><svg width="12" height="14" viewBox="0 0 12 16" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="6" y1="0" x2="6" y2="12" /><polyline points="2 8 6 12 10 8" /></svg></div></div>
                <FlowBlock label="RulePay 引擎" sub="风控 · 转账" icon={<Zap size={16} />} color="blue" active={phase >= 3} />
                <div className="flex justify-center"><div className={`flex flex-col items-center ${phase >= 4 ? "text-emerald-400" : "text-slate-600"}`}><span className="text-[9px]">转账</span><svg width="12" height="14" viewBox="0 0 12 16" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="6" y1="0" x2="6" y2="12" /><polyline points="2 8 6 12 10 8" /></svg></div></div>
                <FlowBlock label="张三账户" sub="已到账 ¥500" icon={<Wallet size={16} />} color="emerald" active={phase >= 4} />
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-4">支付流水</div>
              <div className="space-y-2">{steps.length === 0 ? <div className="text-xs text-slate-500 text-center py-4">等待审批通过...</div> : steps.map(s => <div key={s.id} className="flex items-start gap-2 animate-fade-in"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0"></span><div className="flex-1"><div className="text-[10px] text-slate-300">{s.action}</div><div className="text-[9px] text-slate-600">{s.time}</div></div></div>)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value, icon, highlight }: { label: string; value: string; icon: string; highlight?: boolean }) {
  return <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5"><div className="flex items-center gap-1.5 mb-1"><span className="text-sm">{icon}</span><span className="text-[10px] text-slate-500">{label}</span></div><div className={`text-sm font-bold ${highlight ? "text-amber-400" : "text-white"}`}>{value}</div></div>;
}

function FlowBlock({ label, sub, icon, color, active }: { label: string; sub: string; icon: React.ReactNode; color: string; active: boolean }) {
  const m: Record<string, { bg: string; border: string; text: string }> = { amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400" }, blue: { bg: "bg-blue-500/10", border: "border-blue-500/20", text: "text-blue-400" }, emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400" } };
  const c = m[color];
  return <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-500 ${active ? `${c.bg} ${c.border}` : "bg-white/[0.02] border-white/5 opacity-50"}`}><div className={`w-8 h-8 rounded-lg ${c.bg} ${c.text} flex items-center justify-center`}>{icon}</div><div><div className="text-xs font-medium">{label}</div><div className="text-[10px] text-slate-500">{sub}</div></div></div>;
}
