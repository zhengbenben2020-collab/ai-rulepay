// ============================================================
// AI RulePay - Utility Functions
// ============================================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format currency */
export function formatCurrency(amount: number, prefix = "¥"): string {
  return `${prefix}${amount.toLocaleString()}`;
}

/** Get score color based on thresholds */
export function getScoreColor(score: number): "emerald" | "amber" | "red" {
  if (score >= 80) return "emerald";
  if (score >= 60) return "amber";
  return "red";
}

/** Get score label */
export function getScoreLabel(score: number): string {
  if (score >= 80) return "优秀";
  if (score >= 60) return "一般";
  return "不合格";
}

/** Simulate async delay */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Generate SVG path from data points */
export function dataToPath(data: number[], width = 100, height = 100, padding = 10): string {
  const max = Math.max(...data);
  return data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (val / max) * (height - padding * 2) - padding;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

/** Generate area path (closed) */
export function dataToArea(data: number[], width = 100, height = 100, padding = 10): string {
  const linePath = dataToPath(data, width, height, padding);
  return `${linePath} L ${width} ${height} L 0 ${height} Z`;
}
