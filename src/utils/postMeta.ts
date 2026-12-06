export interface HumanBadgeInfo {
  text: string;
  isPure: boolean;
  tooltip: string;
}

export function getHumanBadge(
  human?: number | string,
  humanRate?: number | string
): HumanBadgeInfo | null {
  const val = human ?? humanRate;
  if (val === undefined || val === null || val === '') return null;

  const str = String(val).trim();
  if (!str) return null;

  const formatted = str.includes('%') ? str : `${str}%`;
  const numMatch = str.match(/\d+(?:\.\d+)?/);
  const num = numMatch ? Number(numMatch[0]) : NaN;
  const isPure = !Number.isNaN(num) && num >= 99;

  return {
    text: `Human ${formatted}`,
    isPure,
    tooltip: isPure
      ? `人类手写率 ${formatted}`
      : `人类手写率 ${formatted}（部分内容由 AI 辅助）`,
  };
}
