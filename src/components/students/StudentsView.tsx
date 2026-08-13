"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { MasteryBadge } from "@/components/ui/MasteryBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { getSections } from "@/lib/data/courses";
import { getSectionStudents } from "@/lib/data/students";
import { getStudentCourseAverage, getMastery } from "@/lib/analytics/mastery";
import { rankStudents } from "@/lib/analytics/priority";
import { CURRENT_WEEK } from "@/lib/calendar/demo";
import { cn } from "@/lib/utils";

export default function StudentsView({ courseId }: { courseId: string }) {
  const sections = getSections(courseId);
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? "");
  const [search, setSearch] = useState("");

  const students = useMemo(
    () => (activeSectionId ? getSectionStudents(courseId, activeSectionId) : []),
    [courseId, activeSectionId]
  );

  const ranked = useMemo(() => rankStudents(students, courseId, CURRENT_WEEK), [students, courseId]);
  const filtered = ranked.filter((r) => r.student.name.toLowerCase().includes(search.trim().toLowerCase()));

  const priorityColor = (total: number) =>
    total >= 60 ? "var(--red-base)" : total >= 35 ? "var(--yellow-base)" : "var(--green-base)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="flex flex-wrap items-center gap-2">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSectionId(s.id)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              s.id === activeSectionId
                ? "bg-[#eef0ff] text-[#4338ca] border border-[#d8dbfb]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent hover:bg-[#eef0f5]"
            )}
          >
            Section {s.name}
          </button>
        ))}
        <div className="relative ml-auto flex items-center gap-2">
          <i className="fa-solid fa-magnifying-glass text-xs text-[var(--text-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาชื่อนักเรียน..."
            className="form-input"
            style={{ width: 220 }}
          />
        </div>
      </div>

      <Card>
        <CardHeader
          title="Focus Queue — ลำดับความเร่งด่วน"
          subtitle="priority = 0.4×severity + 0.3×blocked + 0.2×regression + 0.1×timeliness"
        />
        <div className="scroll-content" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((r) => {
            const avg = getStudentCourseAverage(r.student, courseId);
            const highlight = r.total >= 60;
            return (
              <Link
                key={r.student.id}
                href={`/courses/${courseId}/students/${r.student.id}`}
                className="alert-card clickable-student"
                style={{
                  textDecoration: "none",
                  background: highlight ? "var(--red-soft)" : undefined,
                  borderColor: highlight ? "rgba(220,38,38,0.35)" : undefined,
                }}
              >
                <div className="alert-student-profile">
                  <span
                    className="alert-student-avatar"
                    style={{
                      background: highlight ? "var(--red-soft)" : "transparent",
                      color: highlight ? "var(--red-base)" : undefined,
                    }}
                  >
                    {r.student.avatar}
                  </span>
                  <div>
                    <p className="alert-student-name">
                      <span
                        className="mastery-score-badge"
                        style={{ marginRight: 8, background: "#f1f3f8", color: "var(--text-muted)" }}
                      >
                        #{r.rank}
                      </span>
                      {r.student.name}
                    </p>
                    <p className="alert-student-blocker">
                      Priority Score <b style={{ color: priorityColor(r.total) }}>{r.total}</b> · คะแนนรวม {avg ?? "—"}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MasteryBadge level={avg !== null ? getMastery(avg, true) : "planned"} score={avg} />
                  <span className="alert-btn-action"><i className="fa-solid fa-arrow-right" /></span>
                </div>
              </Link>
            );
          })}
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon"><i className="fa-solid fa-user-slash" /></div>
              <h4>ไม่พบนักเรียน</h4>
              <p>ลองเปลี่ยนคำค้นหา</p>
            </div>
          )}
        </div>
      </Card>

      {/* Priority explanation */}
      <Card>
        <CardHeader title="เกณฑ์ Priority" subtitle="สัดส่วนที่ใช้เรียงลำดับเด็กก่อน-หลัง" />
        <div className="p-6 space-y-3">
          {[
            { label: "Severity — ความรุนแรงของคะแนนต่ำ", weight: 0.4 },
            { label: "Blocked — หัวข้อปลายทางที่ถูกปิดกั้น", weight: 0.3 },
            { label: "Regression — คะแนนถดถอยเมื่อเทียบกับช่วงต้น", weight: 0.2 },
            { label: "Timeliness — ใกล้กำหนดส่งงาน/สอบ", weight: 0.1 },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-3 text-sm">
              <span className="w-80 shrink-0 text-[var(--text-secondary)]">{f.label}</span>
              <div className="flex-1">
                <ProgressBar value={f.weight * 100} color="accent" />
              </div>
              <span className="w-10 text-right text-xs text-[var(--text-muted)]">{Math.round(f.weight * 100)}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}