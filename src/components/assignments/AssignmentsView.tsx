"use client";

import { useMemo, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { MasteryBadge } from "@/components/ui/MasteryBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { getLessons } from "@/lib/data/lessons";
import { getSections } from "@/lib/data/courses";
import { getSectionStudents } from "@/lib/data/students";
import { getCourseAssignments, getLessonAssignments } from "@/lib/data/assignments";
import { getLessonClassAverage, getMastery } from "@/lib/analytics/mastery";
import { cn } from "@/lib/utils";

const TYPE_LABEL: Record<string, string> = { Homework: "HW", Quiz: "QZ", Exam: "EX" };

export default function AssignmentsView({ courseId }: { courseId: string }) {
  const sections = getSections(courseId);
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? "");
  const [selectedAssignmentId, setSelectedAssignmentId] = useState<string | null>(null);
  const students = useMemo(
    () => (activeSectionId ? getSectionStudents(courseId, activeSectionId) : []),
    [courseId, activeSectionId]
  );
  const lessons = getLessons(courseId).filter((l) => l.taught);
  const assignments = getCourseAssignments(courseId).filter((a) => {
    const lesson = lessons.find((l) => l.id === a.lessonId);
    return !!lesson;
  });
  const selected = assignments.find((a) => a.id === selectedAssignmentId) ?? assignments[0];

  const totalHours = getLessons(courseId).reduce((a, l) => a + l.hours, 0);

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
      </div>

      <div className="grid-main" style={{ gridTemplateColumns: "350px 1fr", minHeight: "64vh" }}>
        {/* Assignment list grouped by topic */}
        <Card className="panel-assignments-list">
          <CardHeader title="Assignments" subtitle="งานรายหัวข้อ พร้อมน้ำหนัก Topic Weight" />
          <div className="scroll-content" style={{ padding: "12px 14px" }}>
            {lessons.map((l) => {
              const lessonAssigns = getLessonAssignments(courseId, l.id);
              return (
                <div key={l.id}>
                  <div className="assignment-topic-header">
                    {l.label} · น้ำหนักหัวข้อ {Math.round((l.hours / totalHours) * 100)}% ({l.hours} ชม.)
                  </div>
                  {lessonAssigns.map((a) => {
                    const avg = getLessonClassAverage(courseId, l.id, students);
                    return (
                      <button
                        key={a.id}
                        className={cn("assignment-row", selected?.id === a.id && "active")}
                        onClick={() => setSelectedAssignmentId(a.id)}
                        style={{ width: "100%", textAlign: "left" }}
                      >
                        <span className="assignment-info">
                          <span className="assignment-title">{a.title}</span>
                          <span className="assignment-meta-subtitle">
                            {a.type} · Topic Weight {Math.round(a.weight * 100)}% · ส่ง W{a.dueWeek}
                          </span>
                        </span>
                        <span className="assignment-avg-score" style={{ color: avg !== null && avg >= 60 ? "var(--green-base)" : avg !== null ? "var(--red-base)" : "var(--text-muted)" }}>
                          {avg !== null ? `${avg}%` : "—"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Grading sheet */}
        <Card className="panel-assignment-grading">
          {selected ? (
            <>
              <CardHeader
                title={selected.title}
                subtitle={`${TYPE_LABEL[selected.type]} · หัวข้อ: ${lessons.find((l) => l.id === selected.lessonId)?.label} · น้ำหนัก ${Math.round(selected.weight * 100)}%`}
                right={
                  <MasteryBadge
                    level={getMastery(getLessonClassAverage(courseId, selected.lessonId, students), true)}
                    score={getLessonClassAverage(courseId, selected.lessonId, students)}
                  />
                }
              />
              <div className="scroll-content" style={{ paddingTop: 0 }}>
                <table className="grading-table">
                  <thead>
                    <tr>
                      <th>นักเรียน</th>
                      <th>คะแนน</th>
                      <th>สถานะ</th>
                      <th style={{ width: 140 }}>ความคืบหน้า</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s) => {
                      const grade = s.assignmentGrades[selected.id];
                      const missing = grade === undefined;
                      const late = !missing && grade < 60;
                      return (
                        <tr key={s.id}>
                          <td>
                            <a href={`/courses/${courseId}/students/${s.id}`} className="grading-student-link">
                              <strong style={{ color: "var(--text-primary)" }}>{s.name}</strong>
                            </a>
                          </td>
                          <td>
                            <input
                              type="number"
                              className="grade-input"
                              defaultValue={missing ? "" : grade}
                              min={0}
                              max={100}
                            />
                          </td>
                          <td>
                            <span
                              className={cn(
                                "submission-status-badge",
                                missing ? "status-missing" : late ? "status-late" : "status-submitted"
                              )}
                            >
                              {missing ? "Missing" : late ? "ต่ำกว่าเกณฑ์" : "Submitted"}
                            </span>
                          </td>
                          <td>
                            <ProgressBar value={missing ? 0 : grade!} color={missing ? "planned" : getMastery(grade, true)} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><i className="fa-solid fa-file-circle-question" /></div>
              <h4>ยังไม่มีงาน</h4>
              <p>หัวข้อที่ยังไม่สอนจะไม่มีงานแสดง</p>
            </div>
          )}
        </Card>
      </div>

      {/* Topic weight vs class average */}
      <Card>
        <CardHeader title="Topic Weight เทียบกับ Class Average" subtitle="น้ำหนักหัวข้อจาก syllabus (ชั่วโมงรวม) vs คะแนนเฉลี่ยทั้งห้อง" />
        <div className="p-6 space-y-3">
          {lessons.map((l) => {
            const avg = getLessonClassAverage(courseId, l.id, students);
            return (
              <div key={l.id} className="flex items-center gap-3 text-sm">
                <span className="w-40 shrink-0 truncate">{l.label}</span>
                <div className="flex-1">
                  <ProgressBar value={avg ?? 0} color={getMastery(avg, true)} />
                </div>
                <span className="w-32 shrink-0 text-right text-xs text-[var(--text-muted)]">
                  {avg !== null ? `Avg ${avg}%` : "ไม่มีการประเมิน"} · {Math.round((l.hours / totalHours) * 100)}%
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}