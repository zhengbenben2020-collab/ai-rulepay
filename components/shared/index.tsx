"use client";

import { cn } from "@/lib/utils";
import { THEME_COLORS, type ThemeColor } from "@/lib/constants";
import { ArrowUp, ArrowDown, AlertTriangle } from "lucide-react";
import { useAnimatedValue } from "@/hooks";

// ─── KPI Stat Card ─────────────────────────────────────────
interface KpiCardProps {
  label: string;
  value: number;
  unit: string;
  prefix?: string;
  trend: string;
  trendDir: "up" | "down" | "alert";
  icon: React.ReactNode;
  color: ThemeColor;
}

export function KpiCard({ label, value, unit, prefix, trend, trendDir, icon, color }: KpiCardProps) {
  const c = THEME_COLORS[color];
  const animatedValue = useAnimatedValue(value);

  return (
    <div className={cn("p-5 rounded-2xl bg-gradient-to-br border shadow-lg relative overflow-hidden", c.bg, c.border, c.glow)}>
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] text-slate-400 font-medium">{label}</span>
          <div className={cn("w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center", c.text)}>
            {icon}
          </div>
        </div>
        <div className="flex items-baseline gap-1 mb-2">
          {prefix && <span className="text-sm text-slate-400">{prefix}</span>}
          <span className="text-3xl font-bold text-white">{animatedValue.toLocaleString()}</span>
          <span className="text-xs text-slate-400">{unit}</span>
        </div>
        <div className={cn("flex items-center gap-1 text-[10px]",
          trendDir === "up" ? "text-emerald-400" : trendDir === "down" ? "text-red-400" : "text-amber-400"
        )}>
          {trendDir === "up" && <ArrowUp size={12} />}
          {trendDir === "down" && <ArrowDown size={12} />}
          {trendDir === "alert" && <AlertTriangle size={12} />}
          <span>{trend}</span>
          {trendDir !== "alert" && <span className="text-slate-500 ml-1">vs 上月</span>}
        </div>
      </div>
    </div>
  );
}

// ─── Status Badge ──────────────────────────────────────────
interface StatusBadgeProps {
  status: "active" | "paused" | "expired" | "success" | "failed" | "pending" | "processing";
  label?: string;
  size?: "sm" | "md";
}

export function StatusBadge({ status, label, size = "sm" }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    paused: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    expired: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    failed: "bg-red-500/10 text-red-400 border-red-500/20",
    pending: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    processing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };
  const labels: Record<string, string> = {
    active: "执行中", success: "已完成", paused: "已暂停",
    expired: "已过期", failed: "未通过", pending: "等待中", processing: "处理中",
  };

  return (
    <span className={cn(
      "inline-flex items-center gap-1 border rounded-full font-medium",
      styles[status],
      size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full bg-current", status === "processing" && "animate-pulse")} />
      {label || labels[status]}
    </span>
  );
}

// ─── Glow Card ─────────────────────────────────────────────
interface GlowCardProps {
  color?: ThemeColor;
  children: React.ReactNode;
  className?: string;
}

export function GlowCard({ color = "blue", children, className }: GlowCardProps) {
  const c = THEME_COLORS[color];
  return (
    <div className={cn("rounded-2xl border bg-gradient-to-br", c.bg, c.border, "shadow-lg", c.glow, className)}>
      {children}
    </div>
  );
}

// ─── Score Ring ────────────────────────────────────────────
interface ScoreRingProps {
  score: number;
  size?: number;
}

export function ScoreRing({ score, size = 44 }: ScoreRingProps) {
  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";

  return (
    <svg width={size} height={size} className="flex-shrink-0 -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"
        strokeDasharray={circumference} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1s ease-out" }}
      />
    </svg>
  );
}

// ─── Section Header ────────────────────────────────────────
interface SectionHeaderProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function SectionHeader({ icon, title, subtitle, action }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        {icon}
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">{title}</span>
          {subtitle && <span className="text-[10px] text-slate-600 ml-2">{subtitle}</span>}
        </div>
      </div>
      {action}
    </div>
  );
}

// ─── Thinking Dots ─────────────────────────────────────────
export function ThinkingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "0ms" }} />
      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "150ms" }} />
      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "300ms" }} />
    </div>
  );
}

// ─── Progress Bar ──────────────────────────────────────────
interface ProgressBarProps {
  value: number;
  color?: ThemeColor;
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({ value, color = "blue", showLabel, className }: ProgressBarProps) {
  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-slate-400">进度</span>
          <span className="text-[10px] text-slate-300">{Math.round(value)}%</span>
        </div>
      )}
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-500 relative",
            `bg-gradient-to-r from-${color === "blue" ? "blue" : color === "emerald" ? "emerald" : color === "red" ? "red" : "blue"}-500 to-${color === "blue" ? "cyan" : color === "emerald" ? "emerald" : color === "red" ? "orange" : "cyan"}-400`
          )}
          style={{ width: `${value}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
}
