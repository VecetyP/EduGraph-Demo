"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader } from "@/components/ui/Card";
import { MasteryBadge } from "@/components/ui/MasteryBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { getLessons } from "@/lib/data/lessons";
import { getSectionStudents } from "@/lib/data/students";
import { getSections } from "@/lib/data/courses";
import { getLessonClassAverage, getMastery } from "@/lib/analytics/mastery";
import { topologicalOrder } from "@/lib/graph/route";
import { cn } from "@/lib/utils";

export default function SyllabusView({ courseId, sectionId }: { courseId: string; sectionId?: string }) {
  const [selectedId, setSelectedId] = useState<string>(() => getLessons(courseId)[0]?.id ?? "");
  const router = useRouter();
  const lessons = topologicalOrder(getLessons(courseId));
  const sections = getSections(courseId);
  const activeSectionId = sections.some((section) => section.id === sectionId) ? sectionId : sections[0]?.id;
  const students = activeSectionId ? getSectionStudents(courseId, activeSectionId) : [];
  const cumulative = lessons
    .filter((l) => l.taught)
    .reduce((acc, l) => acc + l.estimatedWeeks, 0);
  const totalWeeks = lessons.reduce((acc, l) => acc + l.estimatedWeeks, 0);
  const selected = lessons.find((l) => l.id === selectedId) ?? lessons[0];

  return (
    <div className="grid-syllabus" style={{ minHeight: "68vh" }}>
      <Card className="panel-syllabus-list">
        <CardHeader title="หลักสูตรและลำดับหัวข้อ" subtitle={`${lessons.length} หัวข้อ · ${totalWeeks} สัปดาห์`} />
        <div className="scroll-content" style={{ padding: "12px 14px" }}>
          {lessons.map((l, i) => {
            const avg = getLessonClassAverage(courseId, l.id, students);
            return (
              <button
                key={l.id}
                className={cn("syllabus-card", !l.taught && "untaught", selectedId === l.id && "active")}
                onClick={() => setSelectedId(l.id)}
                style={{ textDecoration: "none" }}
              >
                <span className="syllabus-seq">{i + 1}</span>
                <span className="syllabus-info">
                  <span className="syllabus-name">{l.label}</span>
                  <span className="syllabus-badge-status">
                    {l.estimatedWeeks} สัปดาห์ · {l.hours} ชม. · {l.taught ? `สอนแล้ว W${l.taughtWeek}` : "ยังไม่สอน"}
                  </span>
                </span>
                <span className="syllabus-tag-badge" style={{ color: avg !== null ? undefined : "var(--text-muted)" }}>
                  {avg !== null ? `${avg}%` : "—"}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {selected && (
        <Card className="panel-syllabus-detail">
          <CardHeader
            title={selected.label}
            subtitle={`${selected.desc} · สอน ${selected.estimatedWeeks} สัปดาห์ (${selected.hours} ชั่วโมง)`}
            right={
              <div className="flex items-center gap-3">
                <MasteryBadge level={getMastery(getLessonClassAverage(courseId, selected.id, students), selected.taught)} score={getLessonClassAverage(courseId, selected.id, students)} />
                <button
                  className="btn btn-outline"
                  style={{ padding: "6px 12px", fontSize: "0.8rem" }}
                  onClick={() => router.push(`/courses/${courseId}/practice?lesson=${selected.id}`)}
                >
                  <i className="fa-solid fa-wand-magic-sparkles" /> สร้างแบบฝึก
                </button>
              </div>
            }
          />
          <div className="scroll-content">
            <div className="overall-progress-card">
              <div className="progress-info">
                <span>ตำแหน่งในเส้นทางหลักสูตร</span>
                <strong>ถึงสัปดาห์ {cumulative > 0 ? cumulative : totalWeeks} / {totalWeeks}</strong>
              </div>
              <ProgressBar value={((cumulative > 0 ? cumulative : totalWeeks) / totalWeeks) * 100} color="accent" />
            </div>

            <div className="diagnostic-section">
              <h4 className="section-title"><i className="fa-solid fa-list-check text-[var(--accent-color)]" /> เนื้อหาย่อย</h4>
              <div className="gap-pill-list" style={{ marginBottom: 8 }}>
                {selected.subtopics.map((s) => (
                  <span key={s} className="blocked-student-pill" style={{ color: "var(--accent-color)", background: "var(--accent-soft)", borderColor: "var(--border-color-hover)" }}>
                    <i className="fa-solid fa-circle-minus" style={{ marginRight: 4, fontSize: 9 }} />
                    {s}
                  </span>
                ))}
              </div>

              <h4 className="section-title" style={{ marginTop: 20 }}>
                <i className="fa-solid fa-clipboard-check text-[var(--accent-color)]" /> การวัดผล
              </h4>
              <table className="grading-table" style={{ marginTop: 8 }}>
                <thead>
                  <tr>
                    <th style={{ width: 60 }}>ลำดับ</th>
                    <th>ประเภท</th>
                    <th>น้ำหนัก (Weight)</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.assessments.map((a, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{a.name}</td>
                      <td>{Math.round(a.weight * 100)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h4 className="section-title" style={{ marginTop: 24 }}>
                <i className="fa-solid fa-compass text-[var(--accent-color)]" /> ต้องเรียนมาก่อน
              </h4>
              <div className="gap-pill-list">
                {selected.prereqs.length > 0 ? (
                  lessons
                    .filter((l) => selected.prereqs.includes(l.id))
                    .map((l) => (
                      <button key={l.id} className="syllabus-card" style={{ width: "auto", margin: 0 }} onClick={() => setSelectedId(l.id)}>
                        <span className="syllabus-seq">P</span>
                        <span className="syllabus-info">
                          <span className="syllabus-name">{l.label}</span>
                        </span>
                      </button>
                    ))
                ) : (
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>หัวข้อนี้เป็นพื้นฐาน ไม่มี prereq</span>
                )}
              </div>

              <h4 className="section-title" style={{ marginTop: 24 }}>
                <i className="fa-solid fa-lightbulb text-yellow" /> คำแนะนำสำหรับครู
              </h4>
              <p className="gap-desc" style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>
                {selected.guidance || "—"}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
