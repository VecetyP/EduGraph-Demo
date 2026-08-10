import type { MasteryLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILL_COLORS: Record<string, string> = {
  green: "var(--green-base)",
  yellow: "var(--yellow-base)",
  red: "var(--red-base)",
  planned: "#c3cad6",
  accent: "var(--accent-color)",
};

export function ProgressBar({
  value,
  color = "accent",
  className,
  style,
}: {
  value: number;
  color?: MasteryLevel | "accent";
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-[#eef0f5]", className)} style={style}>
      <div
        className="h-full rounded-full transition-[width] duration-[400ms] ease-out"
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          background: FILL_COLORS[color] ?? FILL_COLORS.accent,
          transition: "width 0.4s ease",
        }}
      />
    </div>
  );
}
