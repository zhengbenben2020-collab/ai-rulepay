"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, MessageSquare, Brain, Search,
  Zap, Database, ClipboardCheck, Shield,
} from "lucide-react";

const NAV = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Group Chat", href: "/group-chat", icon: MessageSquare },
  { name: "Task Parser", href: "/task-parser", icon: Brain },
  { name: "Compliance Check", href: "/compliance-check", icon: Search },
  { name: "Auto Deduction", href: "/auto-deduction", icon: Zap },
  { name: "Team Treasury", href: "/team-treasury", icon: Database },
  { name: "Withdraw Approval", href: "/withdraw-approval", icon: ClipboardCheck },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen sticky top-0 border-r border-white/5 bg-[#0d1321] flex flex-col">
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/25">
            <Shield size={18} />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">AI RulePay</h1>
            <p className="text-[9px] text-slate-500 uppercase tracking-widest">Governance Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {NAV.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600/20 to-cyan-600/10 border border-blue-500/20 text-white font-medium"
                    : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/10">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <div className="flex-1">
            <div className="text-[10px] font-medium text-slate-200">系统运行中</div>
            <div className="text-[9px] text-slate-500">AI引擎 · 支付引擎 · 正常</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
