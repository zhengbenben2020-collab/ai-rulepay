"use client";

import { Bell, Clock } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  badge?: { label: string; variant: "info" | "success" | "warning" | "danger" };
  rightContent?: React.ReactNode;
}

export function PageHeader({ title, subtitle, badge, rightContent }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-surface-primary/80 backdrop-blur-xl">
      <div className="px-6 h-14 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold">{title}</h2>
          <p className="text-[10px] text-slate-400">{subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          {badge && <StatusBadge label={badge.label} variant={badge.variant} />}
          {rightContent}
        </div>
      </div>
    </header>
  );
}

function StatusBadge({ label, variant }: { label: string; variant: string }) {
  const variantMap: Record<string, string> = {
    info: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    warning: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    danger: "bg-red-500/10 border-red-500/20 text-red-400",
  };

  return (
    <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${variantMap[variant]}`}>
      <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
      {label}
    </span>
  );
}
