import type { MasteryLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const COLORS: Record<MasteryLevel, string> = {
  green: "var(--green-base)",
  yellow: "var(--yellow-base)",
  red: "var(--red-base)",
  planned: "#475569",
};

const SCORE_BG: Record<MasteryLevel, string> = {
  green: "var(--green-soft)",
  yellow: "var(--yellow-soft)",
  red: "var(--red-soft)",
  planned: "#eef1f5",
};

const LABELS: Record<MasteryLevel, string> = {
  green: "เชี่ยวชาญ",
  yellow: "พอใช้",
  red: "ไม่ผ่าน",
  planned: "ยังไม่สอน",
};

export function MasteryBadge({
  level,
  score,
}: {
  level: MasteryLevel;
  score?: number | null;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-[3px] text-[11.5px] font-semibold"
      style={{ background: SCORE_BG[level], color: COLORS[level], border: `1px solid ${COLORS[level]}33` }}
    >
      {LABELS[level]}
      {score !== undefined && score !== null && <span style={{ opacity: 0.7 }}> · {score}%</span>}
    </span>
  );
}

export function MasteryBullet({ level, className }: { level: MasteryLevel; className?: string }) {
  return (
    <span
      className={cn("inline-block h-2 w-2 shrink-0 rounded-full", className)}
      style={{ background: COLORS[level] }}
    />
  );
}

export function MasteryText({ level, children }: { level: MasteryLevel; children?: React.ReactNode }) {
  return <span style={{ color: COLORS[level] }}>{children ?? LABELS[level]}</span>;
}
