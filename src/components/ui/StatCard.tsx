import { cn } from "@/lib/utils";

/**
 * Stat card แบบเดียวกับ metric-mini-card ใน header —
 * ใช้แสดงตัวเลขสำคัญในหน้า views ต่าง ๆ
 */
export function StatCard({
  label,
  value,
  icon,
  accent = "purple",
  sub,
}: {
  label: string;
  value: React.ReactNode;
  icon: string;
  accent?: "green" | "yellow" | "red" | "purple" | "slate";
  sub?: React.ReactNode;
}) {
  return (
    <div className="metric-mini-card" style={{ width: "auto", flexGrow: 1, height: "auto", padding: "12px 14px" }}>
      <div className="metric-info">
        <span className="metric-label">{label}</span>
        <span
          className={cn(
            "metric-value",
            accent === "green" && "green",
            accent === "yellow" && "yellow",
            accent === "red" && "red"
          )}
          style={accent === "purple" || accent === "slate" ? { color: accent === "purple" ? "var(--accent-color)" : "#94a3b8" } : undefined}
        >
          {value}
        </span>
        {sub && <span className="metric-label" style={{ textTransform: "none" }}>{sub}</span>}
      </div>
      <div className={cn("metric-icon", accent === "green" && "green", accent === "yellow" && "yellow", accent === "red" && "red")}>
        <i className={`fa-solid ${icon}`} />
      </div>
    </div>
  );
}