"use client";

import { useMemo, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { MasteryBadge, MasteryBullet } from "@/components/ui/MasteryBadge";
import { getLessons } from "@/lib/data/lessons";
import { getSections } from "@/lib/data/courses";
import { getSectionStudents } from "@/lib/data/students";
import { getStudentCourseAverage, getMastery, getTopicScore } from "@/lib/analytics/mastery";
import { cn } from "@/lib/utils";

export default function GradebookView({ courseId }: { courseId: string }) {
  const sections = getSections(courseId);
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? "");
  const students = useMemo(
    () => (activeSectionId ? getSectionStudents(courseId, activeSectionId) : []),
    [courseId, activeSectionId]
  );
  const lessons = getLessons(courseId);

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
        <span className="ml-auto text-xs text-[var(--text-muted)]">
          {students.length} คน · {lessons.length} หัวข้อ
        </span>
      </div>

      <Card>
        <CardHeader
          title="Gradebook Grid — ตารางคะแนนทั้งหมด"
          subtitle="คะแนนรวมรายหัวข้อ (weighted จากทุกงานในหัวข้อ) — คลิกชื่อนักเรียนเพื่อดูโปรไฟล์"
        />
        <div className="scroll-content" style={{ paddingTop: 0 }}>
          <table className="grading-table">
            <thead>
              <tr>
                <th className="sticky left-0" style={{ background: "#fff" }}>นักเรียน</th>
                {lessons.map((l) => (
                  <th key={l.id} style={{ textAlign: "center" }} title={l.label}>
                    {l.tag}
                  </th>
                ))}
                <th style={{ textAlign: "center" }}>รวม</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const avg = getStudentCourseAverage(s, courseId);
                return (
                  <tr key={s.id}>
                    <td className="sticky left-0" style={{ background: "#fff" }}>
                      <a href={`/courses/${courseId}/students/${s.id}`} className="grading-student-link">
                        <strong style={{ color: "var(--text-primary)" }}>{s.name}</strong>
                      </a>
                    </td>
                    {lessons.map((l) => {
                      const score = getTopicScore(s, courseId, l.id);
                      const level = getMastery(score, l.taught);
                      return (
                        <td key={`${s.id}-${l.id}`} style={{ textAlign: "center" }}>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                            <MasteryBullet level={level} />
                            <span style={{ color: "var(--text-primary)" }}>{score ?? "—"}</span>
                          </span>
                        </td>
                      );
                    })}
                    <td style={{ textAlign: "center", fontWeight: 700, color: "var(--text-primary)" }}>{avg ?? "—"}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}