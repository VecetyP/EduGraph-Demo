"use client";

import { useMemo, useState } from "react";
import type { Lesson, MasteryLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface GraphNodeData {
  lesson: Lesson;
  score: number | null;
  mastery: MasteryLevel;
}

const NODE_STROKE: Record<MasteryLevel, string> = {
  green: "var(--green-base)",
  yellow: "var(--yellow-base)",
  red: "var(--red-base)",
  planned: "#475569",
};

export default function KnowledgeGraph({
  nodes,
  width = 1050,
  height = 500,
  activeLessonId,
  onNodeClick,
  onNodeHover,
  routePath,
  label = "knowledge-graph",
}: {
  nodes: GraphNodeData[];
  width?: number;
  height?: number;
  activeLessonId?: string | null;
  onNodeClick?: (lessonId: string) => void;
  onNodeHover?: (lessonId: string | null) => void;
  routePath?: string[];
  label?: string;
}) {
  const [hover, setHover] = useState<string | null>(null);

  const { edges, maxX, maxY } = useMemo(() => {
    const byId = new Map(nodes.map((n) => [n.lesson.id, n]));
    const edges = nodes.flatMap((n) =>
      n.lesson.prereqs
        .filter((p) => byId.has(p))
        .map((p) => {
          const from = byId.get(p)!;
          const mastered = from.score !== null && from.score >= 60;
          const inRoute = !!routePath && routePath.includes(p) && routePath.includes(n.lesson.id);
          return { from: p, to: n.lesson.id, mastered, inRoute };
        })
    );
    const maxX = Math.max(...nodes.map((n) => n.lesson.x + 70), width);
    const maxY = Math.max(...nodes.map((n) => n.lesson.y + 70), height);
    return { edges, maxX, maxY };
  }, [nodes, width, height, routePath]);

  const nodePos = (id: string) => {
    const n = nodes.find((nn) => nn.lesson.id === id);
    return { x: n?.lesson.x ?? 0, y: n?.lesson.y ?? 0 };
  };

  // Marker defs per color
  const markers = (["green", "yellow", "red", "muted"] as const).map((c) => (
    <marker
      key={c}
      id={`${label}-arrow-${c}`}
      markerWidth="10"
      markerHeight="10"
      refX="8"
      refY="3"
      orient="auto"
      markerUnits="strokeWidth"
    >
      <path d="M0,0 L0,6 L9,3 z" className={c} />
    </marker>
  ));

  return (
    <svg viewBox={`0 0 ${maxX} ${maxY}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      <defs>{markers}</defs>

      {edges.map((e) => {
        const from = nodePos(e.from);
        const to = nodePos(e.to);
        const d = `M ${from.x} ${from.y} C ${from.x + 46} ${from.y + (to.y > from.y ? 22 : -22)}, ${to.x - 46} ${to.y + (to.y > from.y ? -22 : 22)}, ${to.x} ${to.y}`;
        const stroke = e.mastered ? "var(--green-base)" : "#2d3748";
        return (
          <path
            key={`${e.from}->${e.to}`}
            d={d}
            className={cn("graph-edge", e.inRoute && !e.mastered ? "dashed" : "solid")}
            style={{ stroke: e.inRoute && !e.mastered ? "var(--accent-color)" : stroke, opacity: hover && hover !== e.from && hover !== e.to ? 0.35 : 1, strokeWidth: e.inRoute ? 2.4 : 1.6 }}
            markerEnd={`url(#${label}-arrow-${e.mastered ? "green" : "muted"})`}
          />
        );
      })}

      {nodes.map((n) => {
        const { x, y } = nodePos(n.lesson.id);
        const stroke = NODE_STROKE[n.mastery];
        const isActive = activeLessonId === n.lesson.id || hover === n.lesson.id;
        return (
          <g
            key={n.lesson.id}
            transform={`translate(${x}, ${y})`}
            className={cn("graph-node", isActive && "active")}
            role={onNodeClick ? "button" : undefined}
            tabIndex={onNodeClick ? 0 : undefined}
            aria-label={onNodeClick ? n.lesson.label : undefined}
            onClick={() => onNodeClick?.(n.lesson.id)}
            onKeyDown={(e) => {
              if (onNodeClick && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onNodeClick(n.lesson.id);
              }
            }}
            onMouseEnter={() => {
              setHover(n.lesson.id);
              onNodeHover?.(n.lesson.id);
            }}
            onMouseLeave={() => {
              setHover(null);
              onNodeHover?.(null);
            }}
            style={{ cursor: onNodeClick ? "pointer" : "default" }}
          >
            <circle className="bg-circle" r={26} style={{ stroke }} />
            <text className="node-tag" dy="0.35em" style={{ fill: stroke }}>
              {n.lesson.tag}
            </text>
            <text className="node-label" y={44} style={{ fill: "#64748b" }}>
              {n.lesson.label.length > 16 ? n.lesson.label.slice(0, 15) + "…" : n.lesson.label}
            </text>
            {n.score !== null && (
              <g>
                <rect className="node-score-bg" x={-24} y={52} width={48} height={16} style={{ stroke }} rx={8} ry={8} />
                <text className="node-score-text" y={64} style={{ fill: stroke, fontSize: 11 }}>
                  {n.score}%
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function GraphLegend({ className }: { className?: string }) {
  const items: Array<[MasteryLevel, string]> = [
    ["green", "≥80%"],
    ["yellow", "60-79%"],
    ["red", "<60%"],
    ["planned", "ยังไม่สอน"],
  ];
  return (
    <div className={cn("flex items-center gap-4", className)} style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
      {items.map(([level, text]) => (
        <span key={level} className="flex items-center gap-1.5">
          <span
            className="legend-dot"
            style={{ width: 8, height: 8, borderRadius: "50%", background: NODE_STROKE[level], display: "inline-block" }}
          />
          {text}
        </span>
      ))}
    </div>
  );
}
