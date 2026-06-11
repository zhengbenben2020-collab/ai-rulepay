"use client";

import { useState, useEffect } from "react";
import {
  Zap, Check, Shield, CreditCard, Wallet, RefreshCw, Lock,
  ArrowRight, ArrowUp, Database, Clock, FileText, Send, Activity,
} from "lucide-react";

const TIMELINE = [
  { time: "14:06:10", title: "AI确认违规", desc: "检测到2名成员未通过合规检查", phase: 0 },
  { time: "14:06:12", title: "生成扣款指令", desc: "创建2笔¥50扣款任务", phase: 0 },
  { time: "14:06:15", title: "执行扣款 #1", desc: "王五 · ¥50 → 团队金库", phase: 1 },
  { time: "14:06:18", title: "执行扣款 #2", desc: "赵六 · ¥50 → 团队金库", phase: 2 },
  { time: "14:06:20", title: "资金入库确认", desc: "团队金库余额更新 +¥100", phase: 4 },
  { time: "14:06:21", title: "通知群成员", desc: "已向群内推送扣款通知", phase: 4 },
];

export default function AutoDeductionPage() {
  const [phase, setPhase] = useState(0);
  const [balance, setBalance] = useState(750);
  const [d1, setD1] = useState<"pending"|"processing"|"success">("pending");
  const [d2, setD2] = useState<"pending"|"processing"|"success">("pending");
  const [showChange, setShowChange] = useState(false);
  const [animBal, setAnimBal] = useState(750);

  useEffect(() => {
    const ts = [
      setTimeout(() => setPhase(1), 1500),
      setTimeout(() => { setPhase(1); setD1("processing"); }, 3000),
      setTimeout(() => { setD1("success"); setBalance(800); }, 4500),
      setTimeout(() => { setPhase(2); setD2("processing"); }, 5500),
      setTimeout(() => { setD2("success"); setBalance(850); }, 7000),
      setTimeout(() => { setPhase(4); setShowChange(true); }, 8000),
    ];
    return () => ts.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const start = animBal, diff = balance - start;
    if (diff === 0) return;
    let f = 0; const total = 30;
    const iv = setInterval(() => { f++; const p = 1 - Math.pow(1 - f / total, 3); setAnimBal(Math.round(start + diff * p)); if (f >= total) clearInterval(iv); }, 16);
    return () => clearInterval(iv);
  }, [balance]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-xl">
        <div className="px-6 h-14 flex items-center justify-between">
          <div><h2 className="text-sm font-bold">Auto Deduction Center</h2><p className="text-[10px] text-slate-400">自动扣款执行中心</p></div>
          <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${phase >= 4 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}>{phase >= 4 ? <Check size={14} /> : <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>}{phase >= 4 ? "扣款完成" : "执行中..."}</span>
        </div>
      </header>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-[#0d1321] to-[#111827]">
            <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400"><FileText size={16} /></div><div><div className="text-xs text-slate-400">扣款任务</div><div className="text-base font-bold">周报更新</div></div></div>
            <div className="grid grid-cols-2 gap-3 mb-4"><div className="p-3 rounded-xl bg-white/[0.03] border border-white/5"><div className="text-[10px] text-slate-500 mb-1">待扣人数</div><div className="text-2xl font-bold">2<span className="text-sm text-slate-400 ml-1">人</span></div></div><div className="p-3 rounded-xl bg-white/[0.03] border border-white/5"><div className="text-[10px] text-slate-500 mb-1">扣款总额</div><div className="text-2xl font-bold text-red-400">¥100</div></div></div>
            <div className="flex items-center gap-2 text-[10px] text-slate-500"><Clock size={12} /><span>规则来源: Rule #004 · 截止周五 18:00</span></div>
          </div>

          <div className="col-span-4 p-6 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-cyan-500/5">
            <div className="flex items-center gap-2 mb-3"><div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400"><Database size={16} /></div><span className="text-xs text-slate-400">团队基金余额</span></div>
            <div className="flex items-baseline gap-2 mb-2"><span className="text-4xl font-bold text-white">¥{animBal}</span>{showChange && <span className="flex items-center gap-0.5 text-sm text-emerald-400"><ArrowUp size={14} />+100</span>}</div>
            {showChange && <div className="flex items-center gap-2"><div className="px-2 py-1 rounded-md bg-slate-700/50 text-xs text-slate-400 line-through">¥750</div><ArrowRight size={14} /><div className="px-2 py-1 rounded-md bg-emerald-500/10 text-xs text-emerald-400 font-semibold border border-emerald-500/20">¥850</div></div>}
          </div>

          <div className="col-span-3 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="text-xs text-slate-400 mb-3">支付系统状态</div>
            <div className="space-y-3">{["签约状态", "代扣授权", "虚拟账户", "资金通道"].map(s => <div key={s} className="flex items-center justify-between"><span className="text-xs text-slate-400">{s}</span><span className="flex items-center gap-1 text-[10px] text-emerald-400"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>正常</span></div>)}</div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8">
            <div className="flex items-center gap-2 mb-4"><Activity size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">扣款执行流程</span></div>
            <div className="p-6 rounded-2xl border border-white/5 bg-[#0d1321]/50">
              <DeductItem name="王五" avatar="👨‍🔧" role="测试工程师" amount={50} status={d1} reason="周报未提交" time="14:06:15" />
              <div className="my-4 border-t border-white/5"></div>
              <DeductItem name="赵六" avatar="👩‍🎨" role="UI设计师" amount={50} status={d2} reason="周报不完整（草稿）" time="14:06:18" />
              {phase >= 4 && (
                <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 animate-fade-in">
                  <div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400"><Check size={16} /></div><div><div className="text-sm font-semibold text-emerald-300">扣款执行完成</div><div className="text-xs text-slate-400">2笔扣款已全部成功入库，资金已转入团队金库</div></div></div><div className="text-right"><div className="text-lg font-bold text-emerald-400">+¥100</div><div className="text-[10px] text-slate-500">入库金额</div></div></div>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-4">
            <div className="flex items-center gap-2 mb-4"><Clock size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">交易时间线</span></div>
            <div className="p-4 rounded-2xl border border-white/5 bg-[#0d1321]/50 space-y-3">
              {TIMELINE.map((t, i) => {
                const done = phase >= t.phase && (t.phase === 0 || (t.phase === 1 && d1 === "success") || (t.phase === 2 && d2 === "success") || (t.phase === 4 && phase >= 4));
                const vis = t.phase === 0 || (t.phase === 1 && phase >= 1) || (t.phase === 2 && (d1 === "success" || phase >= 2)) || (t.phase === 4 && d2 === "success");
                if (!vis) return null;
                return (
                  <div key={i} className="flex items-start gap-3 animate-fade-in">
                    <div className="flex flex-col items-center flex-shrink-0 mt-1"><div className={`w-3 h-3 rounded-full border-2 ${done ? "bg-emerald-400 border-emerald-400" : "bg-blue-400 border-blue-400 animate-pulse"}`}></div><div className="w-px h-6 bg-white/5 mt-1"></div></div>
                    <div className="flex-1 pb-2"><div className="flex items-center gap-2"><span className="text-xs font-medium">{t.title}</span><span className="text-[10px] text-slate-600">{t.time}</span></div><p className="text-[10px] text-slate-500 mt-0.5">{t.desc}</p></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4"><Shield size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">支付基础设施</span></div>
          <div className="grid grid-cols-3 gap-4">
            <PayCard title="支付签约状态" subtitle="Payment Agreement" icon={<CreditCard size={18} />} color="blue" items={[["签约渠道", "RulePay虚拟账户"], ["签约时间", "2024-01-15"], ["协议编号", "RP-2024-001528"], ["协议状态", "生效中"]]} />
            <PayCard title="自动代扣状态" subtitle="Auto Debit" icon={<RefreshCw size={18} />} color="purple" items={[["代扣授权", "已授权"], ["单笔限额", "¥200.00"], ["日累计限额", "¥500.00"], ["授权到期", "2025-01-15"]]} />
            <PayCard title="虚拟账户状态" subtitle="Virtual Account" icon={<Wallet size={18} />} color="cyan" items={[["账户类型", "Team Vault"], ["账户编号", "TV-00428-SH"], ["开户行", "RulePay Bank"], ["账户状态", "正常"]]} />
          </div>
          <div className="mt-6 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/30">
            <div className="text-xs text-slate-400 mb-4 font-medium">资金链路</div>
            <div className="flex items-center justify-between">
              <FlowNode label="成员账户" sub="王五 / 赵六" icon={<Wallet size={16} />} color="slate" />
              <FlowArrow label="¥50 × 2" active={d1 === "success"} />
              <FlowNode label="RulePay" sub="支付引擎" icon={<Zap size={16} />} color="blue" active />
              <FlowArrow label="清算入库" active={phase >= 4} />
              <FlowNode label="团队金库" sub={`¥${animBal}`} icon={<Database size={16} />} color="emerald" active={phase >= 4} />
              <FlowArrow label="审批发放" active={false} dashed />
              <FlowNode label="申请人" sub="待触发" icon={<Send size={16} />} color="slate" dim />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeductItem({ name, avatar, role, amount, status, reason, time }: { name: string; avatar: string; role: string; amount: number; status: string; reason: string; time: string }) {
  return (
    <div className={`p-4 rounded-xl border transition-all duration-500 ${status === "success" ? "bg-emerald-500/5 border-emerald-500/20" : status === "processing" ? "bg-red-500/5 border-red-500/30" : "bg-white/[0.02] border-white/5"}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center text-xl ${status === "success" ? "bg-emerald-500/10" : status === "processing" ? "bg-red-500/10" : "bg-white/5"}`}>{avatar}{status === "success" && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center"><Check size={12} /></span>}</div>
          <div><div className="flex items-center gap-2"><span className="text-sm font-semibold">{name}</span><span className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-slate-400">{role}</span></div><div className="text-xs text-slate-400 mt-0.5">违规原因: {reason}</div></div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right"><div className={`text-xl font-bold ${status === "success" ? "text-emerald-400" : "text-red-400"}`}>-¥{amount}</div><div className="text-[10px] text-slate-500">{time}</div></div>
          <div className={`px-3 py-1.5 rounded-lg text-xs font-medium min-w-[72px] text-center ${status === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : status === "processing" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-white/5 text-slate-400 border border-white/10"}`}>{status === "success" ? "✓ 成功" : status === "processing" ? "扣款中" : "等待中"}</div>
        </div>
      </div>
      {status === "processing" && <div className="mt-3 h-1 rounded-full bg-white/5 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-400 w-3/4"></div></div>}
    </div>
  );
}

function PayCard({ title, subtitle, icon, color, items }: { title: string; subtitle: string; icon: React.ReactNode; color: string; items: string[][] }) {
  const m: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
    blue: { bg: "from-blue-500/10 to-blue-600/5", border: "border-blue-500/20", text: "text-blue-400", iconBg: "bg-blue-500/10" },
    purple: { bg: "from-purple-500/10 to-purple-600/5", border: "border-purple-500/20", text: "text-purple-400", iconBg: "bg-purple-500/10" },
    cyan: { bg: "from-cyan-500/10 to-cyan-600/5", border: "border-cyan-500/20", text: "text-cyan-400", iconBg: "bg-cyan-500/10" },
  };
  const c = m[color];
  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${c.bg} border ${c.border}`}>
      <div className="flex items-center gap-3 mb-4"><div className={`w-10 h-10 rounded-xl ${c.iconBg} ${c.text} flex items-center justify-center`}>{icon}</div><div><div className="text-sm font-semibold">{title}</div><div className="text-[10px] text-slate-500">{subtitle}</div></div></div>
      <div className="space-y-2.5">{items.map(([k, v], i) => <div key={i} className="flex items-center justify-between"><span className="text-xs text-slate-400">{k}</span><div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span className="text-xs font-medium text-slate-200">{v}</span></div></div>)}</div>
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-emerald-400"><Lock size={12} /><span>安全连接 · 加密传输</span></div>
    </div>
  );
}

function FlowNode({ label, sub, icon, color, active, dim }: { label: string; sub: string; icon: React.ReactNode; color: string; active?: boolean; dim?: boolean }) {
  const m: Record<string, string> = { slate: "border-white/10 bg-white/[0.02]", blue: "border-blue-500/30 bg-blue-500/5", emerald: "border-emerald-500/30 bg-emerald-500/5" };
  const tc: Record<string, string> = { slate: "text-slate-400", blue: "text-blue-400", emerald: "text-emerald-400" };
  return (
    <div className={`flex flex-col items-center gap-2 ${dim ? "opacity-40" : ""}`}><div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${m[color]} ${active ? "shadow-lg shadow-blue-500/20" : ""}`}><div className={tc[color]}>{icon}</div></div><div className="text-center"><div className="text-xs font-medium">{label}</div><div className="text-[10px] text-slate-500">{sub}</div></div></div>
  );
}

function FlowArrow({ label, active, dashed }: { label: string; active: boolean; dashed?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1 flex-1 px-2"><div className={`w-full h-px ${dashed ? "border-t border-dashed border-white/10" : active ? "bg-gradient-to-r from-blue-500 to-emerald-400" : "bg-white/10"}`}></div><span className={`text-[9px] ${active ? "text-blue-400" : "text-slate-600"}`}>{label}</span></div>
  );
}
