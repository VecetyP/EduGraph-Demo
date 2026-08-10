"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { MasteryBadge, MasteryBullet } from "@/components/ui/MasteryBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import KnowledgeGraph, { GraphLegend } from "@/components/graph/KnowledgeGraph";
import { getStudent, getSectionStudents } from "@/lib/data/students";
import { getLessons } from "@/lib/data/lessons";
import { getStudentCourseAverage, getMastery, getStudentTopicScores } from "@/lib/analytics/mastery";
import { rankStudents } from "@/lib/analytics/priority";
import { buildLearningRoute } from "@/lib/graph/route";
import { generateStudentSummary, type LlmStudentSummary } from "@/lib/llm/mock";
import { CURRENT_WEEK } from "@/lib/calendar/demo";
import { cn } from "@/lib/utils";

const KIND_ICON: Record<string, string> = {
  mastered: "fa-circle-check",
  unlocked: "fa-play",
  blocked: "fa-lock",
  goal: "fa-flag",
};

export default function StudentProfile({ courseId, studentId }: { courseId: string; studentId: string }) {
  const student = getStudent(studentId);
  const lessons = getLessons(courseId);

  const [llm, setLlm] = useState<LlmStudentSummary | null>(null);
  const [route, setRoute] = useState<ReturnType<typeof buildLearningRoute> | null>(null);

  const scores = useMemo(
    () => (student ? getStudentTopicScores(student, courseId) : {}),
    [student, courseId]
  );

  const priority = useMemo(() => {
    if (!student) return null;
    const cohort = rankStudents(getSectionStudents(courseId, student.sectionId), courseId, CURRENT_WEEK);
    return cohort.find((r) => r.student.id === student.id) ?? null;
  }, [student, courseId]);

  useEffect(() => {
    if (!student) return;
    let cancelled = false;
    Promise.all([
      generateStudentSummary(student, courseId),
      Promise.resolve(
        buildLearningRoute(student, courseId, lessons.filter((l) => !l.taught)[0]?.id ?? lessons[0]?.id ?? "")
      ),
    ]).then(([summary, learningRoute]) => {
      if (!cancelled) {
        setLlm(summary);
        setRoute(learningRoute);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [student, courseId, lessons]);

  if (!student) {
    return (
      <Card>
        <div className="p-6 text-[var(--text-secondary)]">ไม่พบนักเรียนนี้</div>
      </Card>
    );
  }

  const nodes = lessons.map((l) => ({
    lesson: l,
    score: scores[l.id],
    mastery: getMastery(scores[l.id], l.taught),
  }));
  const avg = getStudentCourseAverage(student, courseId);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Link href={`/courses/${courseId}/students`} className="text-sm" style={{ color: "var(--text-muted)" }}>
        <i className="fa-solid fa-arrow-left mr-1" /> กลับรายชื่อนักเรียน
      </Link>

      {/* Header card */}
      <Card>
        <div className="flex flex-wrap items-center gap-4 p-6">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-full font-display text-lg font-bold text-white"
            style={{
              background: "var(--accent-color)",
              
              fontSize: "1rem",
            }}
          >
            {student.avatar}
          </div>
          <div>
            <h2 className="font-display font-bold" style={{ fontSize: "1.2rem", color: "var(--text-primary)" }}>
              {student.name}
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Section {student.sectionId.replace("alg-", "").replace("phy-", "")} · คะแนนรวม{" "}
              <b style={{ color: avg !== null && avg >= 80 ? "var(--green-base)" : avg !== null && avg >= 60 ? "var(--yellow-base)" : "var(--red-base)" }}>
                {avg ?? "—"}%
              </b>
            </p>
          </div>
          {priority && (
            <div className="ml-auto text-right">
              <p className="text-xs text-[var(--text-muted)]">Priority Score (Focus Queue)</p>
              <p className="font-display text-2xl font-bold" style={{ color: priority.total >= 60 ? "var(--red-base)" : priority.total >= 35 ? "var(--yellow-base)" : "var(--green-base)" }}>
                {priority.total}
              </p>
              <p className="text-xs text-[var(--text-muted)]">อันดับ #{priority.rank} ในห้อง</p>
            </div>
          )}
        </div>
      </Card>

      {/* Demo summary */}
      <Card>
        <CardHeader
          title="สรุปความเข้าใจจากข้อมูลสาธิต"
          subtitle="ใช้สัญญาณจากเกรดงานและ self-report ความเข้าใจหลังจบคลาส"
          right={
            <span className="mastery-score-badge" style={{ background: "var(--accent-soft)", color: "var(--accent-color)" }}>
              <i className="fa-solid fa-clipboard-check mr-1" /> Demo Summary
            </span>
          }
        />
        <div className="p-6 space-y-4">
          {llm ? (
            <>
              <p className="text-sm" style={{ lineHeight: 1.7, color: "var(--text-primary)" }}>{llm.summary}</p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="diagnostic-section" style={{ marginBottom: 0 }}>
                  <h4 className="section-title"><i className="fa-solid fa-circle-exclamation text-red" /> จุดที่ติดขัด</h4>
                  <div className="gap-list" style={{ gap: 8 }}>
                    {llm.keyStruggles.map((s) => (
                      <div key={s} className="gap-card" style={{ padding: "10px 14px", color: "var(--red-base)" }}>
                        {s}
                      </div>
                    ))}
                    {llm.keyStruggles.length === 0 && (
                      <p className="text-sm" style={{ color: "var(--green-base)" }}>— ไม่พบหัวข้อที่คะแนนต่ำ</p>
                    )}
                  </div>
                </div>
                <div className="diagnostic-section" style={{ marginBottom: 0 }}>
                  <h4 className="section-title"><i className="fa-solid fa-lightbulb text-yellow" /> คำแนะนำต่อไป</h4>
                  <div className="gap-list" style={{ gap: 8 }}>
                    {llm.recommendedActions.map((a) => (
                      <div key={a} className="gap-card" style={{ padding: "10px 14px", color: "var(--text-primary)" }}>
                        {a}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">
              <i className="fa-solid fa-spinner animate-spin mr-2" />
              กำลังสรุปจากข้อมูลสาธิต...
            </p>
          )}
        </div>
      </Card>

      {/* Graph + route */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="panel-graph lg:col-span-2">
          <CardHeader title={`กราฟความรู้รายบุคคล — ${student.name}`} subtitle="สถานะ mastery ของแต่ละหัวข้อ" />
          <div className="graph-wrapper" style={{ minHeight: 400 }}>
            <KnowledgeGraph nodes={nodes} label={`student-${studentId}`} />
          </div>
          <div className="px-6 pb-4 pt-1">
            <GraphLegend />
          </div>
        </Card>

        <Card className="panel-sidebar">
          <CardHeader title="Route ที่ควรเรียนต่อ" subtitle={`เป้าหมาย: ${route?.goal ?? "—"}`} />
          <div className="scroll-content">
            <div className="topic-mastery-list">
              {route?.steps.map((s) => (
                <div key={s.lessonId} className={cn("mastery-row", s.kind === "goal" && "selected")}>
                  <span className="mastery-topic-info">
                    <i
                      className={`fa-solid ${KIND_ICON[s.kind]}`}
                      style={{
                        color:
                          s.kind === "mastered" ? "var(--green-base)" : s.kind === "unlocked" ? "var(--accent-color)" : s.kind === "blocked" ? "var(--red-base)" : "var(--accent-color)",
                        fontSize: 11,
                        width: 16,
                      }}
                    />
                    <span className="mastery-topic-title">{s.label}</span>
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{s.score > 0 ? `${s.score}%` : "—"}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              หัวข้อคะแนนต่ำกว่า 60: <b style={{ color: "var(--red-base)" }}>{route?.failingCount ?? 0}</b> หัวข้อ
            </p>
          </div>
        </Card>
      </div>

      {/* Topic table */}
      <Card>
        <CardHeader title="คะแนนรายหัวข้อ" subtitle="ความคืบหน้า + self-report ความเข้าใจ (1-5)" />
        <div className="scroll-content">
          <table className="grading-table">
            <thead>
              <tr>
                <th>หัวข้อ</th>
                <th>สถานะ</th>
                <th>คะแนน</th>
                <th>ความเข้าใจตัวเอง</th>
                <th style={{ width: 200 }}>ความคืบหน้า</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((l) => {
                const score = scores[l.id];
                const mastery = getMastery(score, l.taught);
                const self = student.signals[l.id]?.selfReport;
                return (
                  <tr key={l.id}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{l.label}</td>
                    <td><MasteryBadge level={mastery} score={score} /></td>
                    <td style={{ color: "var(--text-secondary)" }}>{score ?? "—"}</td>
                    <td>
                      {self ? (
                        <span style={{ whiteSpace: "nowrap" }}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <i
                              key={n}
                              className="fa-star"
                              style={{ fontSize: 10, marginRight: 2, color: n <= self ? "var(--yellow-base)" : "#d8dce5" }}
                            />
                          ))}
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--text-muted)]">ไม่ตอบ</span>
                      )}
                    </td>
                    <td className="flex items-center gap-2 py-3">
                      <ProgressBar value={score ?? 0} color={mastery} className="flex-1" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Priority breakdown + CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--text-muted)]">
          Priority breakdown: severity {((priority?.severityScore ?? 0) * 100).toFixed(0)}% · blocked{" "}
          {((priority?.blockedCount ?? 0) * 10).toFixed(0)}% · regression {((priority?.regression ?? 0) * 100).toFixed(0)}% ·
          timeliness {((priority?.timeliness ?? 0) * 100).toFixed(0)}%
        </p>
        <Link
          href={`/courses/${courseId}/practice?student=${student.id}`}
          className="btn btn-glow"
          style={{ textDecoration: "none" }}
        >
          <i className="fa-solid fa-wand-magic-sparkles" /> สร้างแบบฝึกหัดให้คนนี้
        </Link>
      </div>
    </div>
  );
}
