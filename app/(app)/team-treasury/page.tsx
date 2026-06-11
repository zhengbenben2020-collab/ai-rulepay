"use client";

import { useState, useEffect } from "react";
import {
  Vault, Database, TrendingUp, Award, Shield, ArrowUp, ArrowDown,
  Wallet, Activity, Star,
} from "lucide-react";

const INCOME = [320, 450, 380, 520, 480, 600, 550, 680, 720, 650, 780, 850];
const EXPENSE = [200, 150, 280, 350, 200, 450, 300, 280, 400, 350, 500, 380];
const GROUPS = [
  { name: "产品组", balance: 850, members: 8, trend: "+12%", color: "blue" },
  { name: "测试组", balance: 1200, members: 6, trend: "+8%", color: "emerald" },
  { name: "运营组", balance: 450, members: 5, trend: "-3%", color: "purple" },
];
const CONTRIB = [
  { rank: 1, name: "王五", avatar: "👨‍🔧", amount: 350, count: 7 },
  { rank: 2, name: "赵六", avatar: "👩‍🎨", amount: 280, count: 5 },
  { rank: 3, name: "孙七", avatar: "👨‍💼", amount: 200, count: 4 },
  { rank: 4, name: "周八", avatar: "👩‍🔬", amount: 150, count: 3 },
  { rank: 5, name: "吴九", avatar: "👨‍🎓", amount: 100, count: 2 },
];
const COMPLIANCE = [
  { rank: 1, name: "张三", avatar: "👨‍💻", score: 98, streak: 24, badge: "gold" },
  { rank: 2, name: "李四", avatar: "👩‍💻", score: 95, streak: 18, badge: "silver" },
  { rank: 3, name: "陈十", avatar: "👨‍🏫", score: 92, streak: 15, badge: "bronze" },
  { rank: 4, name: "林小燕", avatar: "👩‍🎤", score: 88, streak: 12, badge: null },
  { rank: 5, name: "张伟", avatar: "👨‍🔧", score: 85, streak: 10, badge: null },
];
const TXNS = [
  { type: "income", desc: "王五 · 周报违规", amount: 50, time: "14:06" },
  { type: "income", desc: "赵六 · 周报违规", amount: 50, time: "14:06" },
  { type: "expense", desc: "下午茶采购", amount: -120, time: "昨日" },
  { type: "income", desc: "孙七 · CR违规", amount: 30, time: "周三" },
  { type: "income", desc: "周八 · OKR未更新", amount: 100, time: "周二" },
  { type: "expense", desc: "团建聚餐", amount: -500, time: "上周五" },
];

export default function TeamTreasuryPage() {
  const [total, setTotal] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let f = 0; const target = 2500, total2 = 60;
    const iv = setInterval(() => { f++; const p = 1 - Math.pow(1 - f / total2, 3); setTotal(Math.round(target * p)); if (f >= total2) clearInterval(iv); }, 16);
    const t = setTimeout(() => setVisible(true), 800);
    return () => { clearInterval(iv); clearTimeout(t); };
  }, []);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-xl">
        <div className="px-6 h-14 flex items-center justify-between">
          <div><h2 className="text-sm font-bold">Team Treasury</h2><p className="text-[10px] text-slate-400">团队金库 · 数据驾驶舱</p></div>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-amber-500/10 border-amber-500/20 text-amber-400 text-xs"><Database size={14} />3个账簿运行中</span>
        </div>
      </header>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4 p-6 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/5 via-orange-500/5 to-red-500/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-[80px]"></div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-6"><div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400"><Vault size={20} /></div><div><div className="text-sm font-semibold">总资金池</div><div className="text-[10px] text-slate-400">Total Fund Pool</div></div></div>
              <div className="mb-6"><div className="flex items-baseline gap-1"><span className="text-xs text-slate-400">¥</span><span className="text-5xl font-bold bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">{total.toLocaleString()}</span></div><div className="flex items-center gap-2 mt-2"><span className="flex items-center gap-0.5 text-xs text-emerald-400"><ArrowUp size={12} />+13.2%</span><span className="text-[10px] text-slate-500">较上月</span></div></div>
              <div className="grid grid-cols-2 gap-3"><div className="p-3 rounded-xl bg-white/[0.03] border border-white/5"><div className="text-[10px] text-slate-500">本月收入</div><div className="text-sm font-bold text-emerald-400">+¥850</div></div><div className="p-3 rounded-xl bg-white/[0.03] border border-white/5"><div className="text-[10px] text-slate-500">本月支出</div><div className="text-sm font-bold text-red-400">-¥620</div></div></div>
            </div>
          </div>

          <div className="col-span-8">
            <div className="flex items-center gap-2 mb-4"><Wallet size={16} className="text-slate-400" /><span className="text-xs text-slate-400 uppercase tracking-wider font-medium">群账簿</span></div>
            <div className="grid grid-cols-3 gap-4">
              {GROUPS.map(g => {
                const cm: Record<string, string> = { blue: "from-blue-500/10 to-blue-600/5 border-blue-500/20", emerald: "from-emerald-500/10 to-emerald-600/5 border-emerald-500/20", purple: "from-purple-500/10 to-purple-600/5 border-purple-500/20" };
                const icon: Record<string, string> = { 产品组: "💼", 测试组: "🧪", 运营组: "📊" };
                const pos = g.trend.startsWith("+");
                return (
                  <div key={g.name} className={`p-5 rounded-2xl bg-gradient-to-br ${cm[g.color]} border shadow-lg`}>
                    <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><span className="text-xl">{icon[g.name]}</span><div><div className="text-sm font-semibold">{g.name}</div><div className="text-[10px] text-slate-500">{g.members}人</div></div></div><span className={`text-[10px] flex items-center gap-0.5 ${pos ? "text-emerald-400" : "text-red-400"}`}>{pos ? <ArrowUp size={12} /> : <ArrowDown size={12} />}{g.trend}</span></div>
                    <div className="flex items-baseline gap-1"><span className="text-[10px] text-slate-500">¥</span><span className="text-2xl font-bold text-white">{g.balance.toLocaleString()}</span></div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 p-4 rounded-xl bg-[#0d1321]/50 border border-white/5">
              <div className="flex items-center justify-between mb-2"><span className="text-xs text-slate-400">资金分布</span><span className="text-xs text-slate-500">总计 ¥2,500</span></div>
              <div className="h-3 rounded-full bg-white/5 overflow-hidden flex"><div className="h-full bg-gradient-to-r from-blue-500 to-blue-400" style={{ width: "34%" }}></div><div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: "48%" }}></div><div className="h-full bg-gradient-to-r from-purple-500 to-purple-400" style={{ width: "18%" }}></div></div>
              <div className="flex items-center gap-4 mt-2"><Legend color="bg-blue-400" label="产品组 34%" /><Legend color="bg-emerald-400" label="测试组 48%" /><Legend color="bg-purple-400" label="运营组 18%" /></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><TrendingUp size={16} className="text-emerald-400" /><span className="text-sm font-semibold">收入趋势</span></div><span className="text-xs text-emerald-400 flex items-center gap-1"><ArrowUp size={12} /> +18% YoY</span></div>
            <AreaChart data={INCOME} color="#10b981" visible={visible} />
          </div>
          <div className="p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><Activity size={16} className="text-red-400" /><span className="text-sm font-semibold">支出趋势</span></div><span className="text-xs text-amber-400 flex items-center gap-1"><ArrowUp size={12} /> +5% YoY</span></div>
            <AreaChart data={EXPENSE} color="#f87171" visible={visible} />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center gap-2 mb-1"><Award size={16} className="text-amber-400" /><span className="text-sm font-semibold">贡献排行榜</span></div>
            <p className="text-[10px] text-slate-500 mb-4">累计贡献金额最高的成员</p>
            <div className="space-y-3">{CONTRIB.map(it => <RankRow key={it.rank} item={it} type="contribution" />)}</div>
          </div>
          <div className="col-span-4 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center gap-2 mb-1"><Shield size={16} className="text-blue-400" /><span className="text-sm font-semibold">最守约员工</span></div>
            <p className="text-[10px] text-slate-500 mb-4">合规率最高 · 连续守约天数</p>
            <div className="space-y-3">{COMPLIANCE.map(it => <RankRow key={it.rank} item={it} type="compliance" />)}</div>
          </div>
          <div className="col-span-4 p-5 rounded-2xl border border-white/5 bg-[#0d1321]/50">
            <div className="flex items-center gap-2 mb-1"><Activity size={16} className="text-slate-400" /><span className="text-sm font-semibold">最近流水</span></div>
            <p className="text-[10px] text-slate-500 mb-4">最近交易记录</p>
            <div className="space-y-2">{TXNS.map((tx, i) => { const inc = tx.type === "income"; return <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.02]"><div className={`w-8 h-8 rounded-lg flex items-center justify-center ${inc ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>{inc ? <ArrowUp size={14} /> : <ArrowDown size={14} />}</div><div className="flex-1 min-w-0"><div className="text-xs font-medium truncate">{tx.desc}</div><div className="text-[10px] text-slate-500">{tx.time}</div></div><span className={`text-sm font-semibold ${inc ? "text-emerald-400" : "text-red-400"}`}>{inc ? "+" : ""}¥{Math.abs(tx.amount)}</span></div>; })}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AreaChart({ data, color, visible }: { data: number[]; color: string; visible: boolean }) {
  const max = Math.max(...data);
  const pts = data.map((v, i) => ({ x: (i / (data.length - 1)) * 100, y: 100 - (v / max) * 80 - 10 }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const id = color.replace("#", "");
  return (
    <div className={`h-32 transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs><linearGradient id={`a${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.2" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
        <path d={`${line} L 100 100 L 0 100 Z`} fill={`url(#a${id})`} /><path d={line} fill="none" stroke={color} strokeWidth="0.8" />
        {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="1.2" fill={color} />)}
      </svg>
      <div className="flex items-center justify-between mt-1"><span className="text-xs text-slate-400">¥{data[0]}</span><span className="text-xs font-semibold" style={{ color }}>¥{data[data.length - 1]}</span></div>
    </div>
  );
}

function RankRow({ item, type }: { item: any; type: string }) {
  const rc: Record<number, string> = { 1: "from-amber-500 to-yellow-400 text-amber-900", 2: "from-slate-300 to-slate-400 text-slate-800", 3: "from-amber-700 to-amber-600 text-amber-100" };
  const bc: Record<string, string> = { gold: "bg-amber-500/20 text-amber-400 border-amber-500/30", silver: "bg-slate-400/20 text-slate-300 border-slate-400/30", bronze: "bg-amber-700/20 text-amber-600 border-amber-700/30" };
  return (
    <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.02]">
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${item.rank <= 3 ? `bg-gradient-to-br ${rc[item.rank]}` : "bg-white/5 text-slate-400"}`}>{item.rank}</div>
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm">{item.avatar}</div>
      <div className="flex-1 min-w-0"><div className="flex items-center gap-1.5"><span className="text-xs font-medium truncate">{item.name}</span>{type === "compliance" && item.badge && <span className={`px-1 py-0.5 rounded text-[8px] border ${bc[item.badge]}`}>{item.badge === "gold" ? "金" : item.badge === "silver" ? "银" : "铜"}</span>}</div><div className="text-[10px] text-slate-500">{type === "contribution" ? `${item.count}次违规` : `连续${item.streak}天守约`}</div></div>
      <div className="text-right flex-shrink-0">{type === "contribution" ? <div className="text-sm font-bold text-amber-400">¥{item.amount}</div> : <div className="flex items-center gap-1"><Star size={14} className="text-emerald-400 fill-emerald-400" /><span className="text-sm font-bold text-emerald-400">{item.score}</span></div>}</div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return <div className="flex items-center gap-1.5"><span className={`w-2 h-2 rounded-full ${color}`}></span><span className="text-[10px] text-slate-400">{label}</span></div>;
}
