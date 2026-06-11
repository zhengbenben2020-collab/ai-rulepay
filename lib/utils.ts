// ============================================================
// AI RulePay - Utility Functions (zero external dependencies)
// ============================================================

/** Simple class name join */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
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
