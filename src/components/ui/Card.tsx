import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  style,
}: {
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className={cn("min-w-0 overflow-hidden rounded-xl border border-[#e6e8ee] bg-white shadow-[0_1px_1px_rgba(16,24,40,.035),0_12px_28px_-22px_rgba(16,24,40,.2)]", className)} style={style}>
      {children}
    </div>
  );
}

export function PanelBody({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("p-4 sm:p-5", className)}>{children}</div>;
}

export function CardHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-3 border-b border-[#e6e8ee] p-4 sm:flex-row sm:gap-4 sm:px-5">
      <div>
        <h3 className="font-display text-[15px] font-bold tracking-[-.01em] text-[#1c2030]">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-[#7a8496]">{subtitle}</p>}
      </div>
      {right && <div className="flex w-full items-center gap-3 sm:w-auto">{right}</div>}
    </div>
  );
}
