"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import KnowledgeGraph, { GraphLegend } from "@/components/graph/KnowledgeGraph";
import { getSections } from "@/lib/data/courses";
import { getLessons } from "@/lib/data/lessons";
import { getSectionStudents } from "@/lib/data/students";
import {
  getClassAverages,
  getGlobalClassAverage,
  getMastery,
  getTopicScore,
} from "@/lib/analytics/mastery";
import { getRootCauseMap, getStrugglingStudents } from "@/lib/analytics/struggling";
import { CURRENT_WEEK } from "@/lib/calendar/demo";
import { cn } from "@/lib/utils";

export default function DashboardView({ courseId, sectionId }: { courseId: string; sectionId?: string }) {
  const sections = getSections(courseId);
  const activeSection = sections.find((s) => s.id === sectionId) ?? sections[0];
  const students = useMemo(
    () => (activeSection ? getSectionStudents(courseId, activeSection.id) : []),
    [courseId, activeSection]
  );
  const lessons = getLessons(courseId);

  const classAvg = students.length ? getGlobalClassAverage(courseId, students) : null;
  const struggleMap = getRootCauseMap(courseId, students).slice(0, 2);
  const alerts = getStrugglingStudents(courseId, students);
  const avgs = getClassAverages(courseId, students);
  const weakest = struggleMap[0];

  const graphNodes = lessons.map((l) => ({
    lesson: l,
    score: avgs[l.id],
    mastery: getMastery(avgs[l.id], l.taught),
  }));

  return (
    <div className="dashboard-surface">
      <div className="teacher-brief">
        <div className="teacher-brief-main">
          <strong>
            {weakest
              ? `ทบทวน ${weakest.label} ก่อน`
              : "พร้อมเดินหน้าบทถัดไป"}
          </strong>
          {weakest && <p>{weakest.count} คนต่ำกว่าเกณฑ์</p>}
        </div>
        <div className="teacher-brief-actions">
          <Link href={`/courses/${courseId}/practice`} className="btn btn-glow">
            <i className="fa-solid fa-pen-to-square" /> สร้างแบบฝึก
          </Link>
        </div>
      </div>

      <div className="grid-main dashboard-grid">
        <Card className="panel-graph">
          <CardHeader
            title="แผนที่ความรู้ของห้อง"
            subtitle={`ห้อง ${activeSection?.name ?? "—"} · สัปดาห์ ${CURRENT_WEEK}`}
            right={
              <>
                <GraphLegend />
                <Link
                  href={`/courses/${courseId}/map`}
                  className="btn btn-glow"
                  style={{ padding: "6px 12px", fontSize: "0.78rem", textDecoration: "none" }}
                >
                  <i className="fa-solid fa-route" /> เปิดเต็ม
                </Link>
              </>
            }
          />
          <div className="graph-wrapper dashboard-graph">
            <KnowledgeGraph nodes={graphNodes} label="class-map" />
          </div>
        </Card>

        <Card className="panel-sidebar">
          <CardHeader title="ต้องช่วยก่อน" subtitle={`${alerts.length} คน · ${classAvg ?? "—"}% เฉลี่ย`} />
          <div className="scroll-content">
            <div className="diagnostic-section">
              <h4 className="section-title">หัวข้อ</h4>
              <div className="gap-list">
                {struggleMap.map((entry) => {
                  const lesson = lessons.find((l) => l.id === entry.lessonId);
                  const strugglingStudents = students.filter(
                    (s) => (getTopicScore(s, courseId, entry.lessonId) ?? 100) < 60
                  );
                  return (
                    <div key={entry.lessonId} className="gap-card">
                      <div className="gap-card-header">
                        <span className="gap-card-title">{entry.label}</span>
                        <span className="gap-score text-red" style={{ color: "var(--red-base)" }}>{entry.count} คน</span>
                      </div>
                      <div className="gap-pill-list">
                        {strugglingStudents.slice(0, 6).map((s) => (
                          <Link key={s.id} href={`/courses/${courseId}/students/${s.id}`} className="blocked-student-pill" style={{ textDecoration: "none" }}>
                            {s.name.split(" ")[0]}
                          </Link>
                        ))}
                        {strugglingStudents.length === 0 && (
                          <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>ไม่มีปัญหา</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="diagnostic-section">
              <h4 className="section-title">Focus Queue</h4>
              <div className="student-alert-list">
                {alerts.slice(0, 6).map(({ student, struggle }) => (
                  <Link
                    key={student.id}
                    href={`/courses/${courseId}/students/${student.id}`}
                    className="alert-card clickable-student"
                    style={{ textDecoration: "none" }}
                  >
                    <div className="alert-student-profile">
                      <div className="alert-student-avatar">{student.avatar}</div>
                      <div>
                        <p className="alert-student-name">{student.name}</p>
                        <p className="alert-student-blocker">
                          {lessons.find((l) => l.id === struggle.lessonId)?.label ?? struggle.lessonId} · {struggle.score}%
                        </p>
                      </div>
                    </div>
                    <span className="alert-btn-action" style={{ textDecoration: "none" }}>
                      <i className="fa-solid fa-arrow-right" />
                    </span>
                  </Link>
                ))}
                {alerts.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon"><i className="fa-solid fa-circle-check" /></div>
                    <h4>ห้องเรียนนี้แข็งแรง</h4>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="dashboard-actions" aria-label="ทางลัด">
        <Link href={`/courses/${courseId}/students`} className="action-tile">
          <span><i className="fa-solid fa-users" /></span>
          <strong>นักเรียน</strong>
        </Link>
        <Link href={`/courses/${courseId}/gradebook`} className="action-tile">
          <span><i className="fa-solid fa-table" /></span>
          <strong>ตารางคะแนน</strong>
        </Link>
        <Link href={`/courses/${courseId}/reports`} className="action-tile">
          <span><i className="fa-solid fa-file-invoice" /></span>
          <strong>รายงาน</strong>
        </Link>
      </div>

      <div className="dashboard-bottom-grid">
        <Card>
          <CardHeader title="สถานะหัวข้อที่สอนแล้ว" subtitle="ดูเร็วว่าหัวข้อไหนควรทบทวนก่อนเดินต่อ" />
          <div className="p-5 space-y-3">
            {lessons.slice(0, 5).map((l) => {
              const avg = avgs[l.id];
              return (
                <div key={l.id} className="flex items-center gap-3 text-sm">
                  <span className={cn("w-40 shrink-0 truncate", l.taught ? "" : "text-[var(--text-muted)]")}>
                    {l.label}
                  </span>
                  <div className="flex-1">
                    <ProgressBar value={l.taught ? (avg ?? 0) : 0} color={l.taught ? getMastery(avg, true) : "planned"} />
                  </div>
                  <span className="w-24 shrink-0 text-right text-xs text-[var(--text-muted)]">
                    {l.taught ? (avg !== null ? `Avg ${avg}%` : "สอนแล้ว") : `W${l.estimatedWeeks}`}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
