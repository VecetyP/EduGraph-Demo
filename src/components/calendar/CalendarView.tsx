"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { getCourseCalendar, CURRENT_WEEK, SEMESTER_WEEKS } from "@/lib/calendar/demo";
import { cn } from "@/lib/utils";

const KIND_STYLE: Record<string, { icon: string; color: string }> = {
  teach: { icon: "fa-chalkboard-user", color: "var(--accent-color)" },
  review: { icon: "fa-book-open-reader", color: "var(--accent-color)" },
  assignment: { icon: "fa-pen-to-square", color: "var(--yellow-base)" },
  exam: { icon: "fa-file-lines", color: "var(--red-base)" },
};

const KIND_LABEL: Record<string, string> = {
  teach: "สอน",
  review: "ทบทวน",
  assignment: "ส่งงาน",
  exam: "สอบ",
};

export default function CalendarView({ courseId }: { courseId: string }) {
  const events = getCourseCalendar(courseId);
  const [weeksWindow, setWeeksWindow] = useState<[number, number]>([1, 8]);
  const [start, end] = weeksWindow;
  const weeks = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--text-muted)]">
          สัปดาห์ปัจจุบัน <b style={{ color: "var(--accent-color)" }}>W{CURRENT_WEEK}</b> จาก {SEMESTER_WEEKS} สัปดาห์
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setWeeksWindow(([a, b]) => [Math.max(1, a - 8), Math.max(1, a - 1)])}
            disabled={start <= 1}
            className="btn btn-outline"
            style={{ padding: "6px 12px", fontSize: "0.78rem" }}
          >
            <i className="fa-solid fa-chevron-left" /> ก่อนหน้า
          </button>
          <button
            onClick={() => setWeeksWindow(([a, b]) => [Math.min(b + 1, SEMESTER_WEEKS), Math.min(SEMESTER_WEEKS, b + 8)])}
            disabled={end >= SEMESTER_WEEKS}
            className="btn btn-outline"
            style={{ padding: "6px 12px", fontSize: "0.78rem" }}
          >
            ถัดไป <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      </div>

      <Card>
        <CardHeader
          title="ปฏิทินการเรียนรายสัปดาห์"
          subtitle="ตารางสอน ทบทวน ส่งงาน และสอบจากแผนหลักสูตร"
        />
        <div className="grid grid-cols-1 gap-3 p-6 md:grid-cols-2 xl:grid-cols-4">
          {weeks.map((week) => {
            const weekEvents = events.filter((e) => e.week === week);
            const isCurrent = week === CURRENT_WEEK;
            return (
              <div
                key={week}
                className="gap-card"
                style={{
                  background: isCurrent ? "var(--accent-soft)" : "#fff",
                  borderColor: isCurrent ? "rgba(79,70,229,0.4)" : "var(--border-color)",
                  gap: 8,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="gap-card-title" style={{ fontSize: "0.92rem" }}>Week {week}</span>
                  {isCurrent && (
                    <span className="mastery-score-badge" style={{ background: "var(--accent-soft)", color: "var(--accent-color)" }}>
                      สัปดาห์นี้
                    </span>
                  )}
                </div>
                {weekEvents.length === 0 && (
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>ไม่มีกิจกรรม</p>
                )}
                {weekEvents.map((e) => {
                  const style = KIND_STYLE[e.kind];
                  return (
                    <div
                      key={e.id}
                      className="flex items-start gap-2 rounded-md border px-2.5 py-1.5"
                      style={{ borderColor: `${style.color}33`, background: `${style.color}0d`, fontSize: "0.78rem" }}
                    >
                      <i className={`fa-solid ${style.icon} mt-0.5`} style={{ color: style.color }} />
                      <div className="min-w-0">
                        <p style={{ fontWeight: 600, color: "var(--text-primary)" }}>{e.title}</p>
                        <p style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                          {e.day} · {KIND_LABEL[e.kind]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
