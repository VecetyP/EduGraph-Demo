"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card, CardHeader, PanelBody } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { MasteryBadge, MasteryBullet } from "@/components/ui/MasteryBadge";
import KnowledgeGraph, { GraphLegend } from "@/components/graph/KnowledgeGraph";
import { getSections } from "@/lib/data/courses";
import { getLessons } from "@/lib/data/lessons";
import { getSectionStudents } from "@/lib/data/students";
import { getClassAverages, getMastery, getLessonClassAverage } from "@/lib/analytics/mastery";
import { getStudentsStrugglingAtLesson } from "@/lib/analytics/struggling";
import { topologicalOrder, getDownstreamLessons } from "@/lib/graph/route";
import { cn } from "@/lib/utils";

export default function MapView({ courseId }: { courseId: string }) {
  const sections = getSections(courseId);
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? "");
  const students = useMemo(
    () => (activeSectionId ? getSectionStudents(courseId, activeSectionId) : []),
    [courseId, activeSectionId]
  );
  const lessons = getLessons(courseId);
  const avgs = getClassAverages(courseId, students);
  const nodes = lessons.map((l) => ({
    lesson: l,
    score: avgs[l.id],
    mastery: getMastery(avgs[l.id], l.taught),
  }));

  const route = topologicalOrder(lessons);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    route.find((l) => l.taught)?.id ?? null
  );
  const selected = lessons.find((l) => l.id === selectedLessonId);
  const strugglingAt = (lessonId: string) => getStudentsStrugglingAtLesson(courseId, lessonId, students);

  // Route ไฮไลต์ = เริ่มจากจุดอ่อนที่สุดของห้องวิ่งไปปลายทาง
  const routePath = useMemo(() => {
    const choke = [...lessons]
      .filter((l) => l.taught)
      .sort((a, b) => (avgs[a.id] ?? 100) - (avgs[b.id] ?? 100))[0];
    if (!choke) return route.map((l) => l.id);
    const path = new Set<string>([choke.id, ...getDownstreamLessons(choke.id, courseId)]);
    let cur = choke.id;
    const guard = new Set<string>();
    while (cur && !guard.has(cur)) {
      guard.add(cur);
      const l = lessons.find((x) => x.id === cur);
      const best = (l?.prereqs ?? [])
        .map((p) => ({ p, avg: avgs[p] ?? 0 }))
        .sort((a, b) => b.avg - a.avg)[0];
      if (best) {
        path.add(best.p);
        cur = best.p;
      } else break;
    }
    return route.map((l) => l.id).filter((id) => path.has(id));
  }, [avgs, lessons, courseId, route]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Section chips */}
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
        <span className="ml-auto text-xs text-[var(--text-muted)]">{students.length} คน · เลือก node เพื่อดูรายชื่อที่ต้องช่วย</span>
      </div>

      <div className="grid-main" style={{ gridTemplateColumns: "1fr 350px", minHeight: "64vh" }}>
        <Card className="panel-graph">
          <CardHeader
            title="แผนที่ความรู้ของห้อง"
            subtitle="เส้นประคือ route ที่ระบบแนะนำ สี node คือคะแนนเฉลี่ยทั้งห้อง"
            right={<GraphLegend />}
          />
          <div className="graph-wrapper" style={{ minHeight: 430, maxHeight: 470 }}>
            <KnowledgeGraph
              nodes={nodes}
              label="class-map"
              routePath={routePath}
              activeLessonId={selectedLessonId}
              onNodeClick={setSelectedLessonId}
            />
          </div>
        </Card>

        <Card className="panel-sidebar">
          <CardHeader title={selected ? `หัวข้อ: ${selected.label}` : "รายชื่อที่ควรดูแล"} />
          <div className="scroll-content">
            {selected ? (
              <div className="student-alert-list" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {strugglingAt(selected.id).map((s) => (
                  <Link
                    key={s.id}
                    href={`/courses/${courseId}/students/${s.id}`}
                    className="alert-card clickable-student"
                    style={{ textDecoration: "none" }}
                  >
                    <div className="alert-student-profile">
                      <div className="alert-student-avatar">{s.avatar}</div>
                      <div>
                        <p className="alert-student-name">{s.name}</p>
                        <p className="alert-student-blocker">
                          เกรดหัวข้อนี้: {getLessonClassAverage(courseId, selected.id, [s])}%
                        </p>
                      </div>
                    </div>
                    <span className="alert-btn-action"><i className="fa-solid fa-arrow-right" /></span>
                  </Link>
                ))}
                {strugglingAt(selected.id).length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon"><i className="fa-solid fa-circle-check" /></div>
                    <h4>ผ่านเกณฑ์ทั้งหมด</h4>
                    <p>ไม่มีเด็กที่คะแนนต่ำกว่า 60 ในหัวข้อนี้</p>
                  </div>
                )}
                <h4 className="section-title" style={{ marginTop: 12 }}>
                  <i className="fa-solid fa-compass text-[var(--accent-color)]" /> เส้นทางการเรียน
                </h4>
                <div className="topic-mastery-list">
                  {route.map((l, i) => {
                    const avg = avgs[l.id];
                    const mastery = getMastery(avg, l.taught);
                    const seq = routePath.includes(l.id) ? i + 1 : null;
                    return (
                      <button
                        key={l.id}
                        className={cn("mastery-row", selectedLessonId === l.id && "selected")}
                        onClick={() => setSelectedLessonId(l.id)}
                        style={{ textAlign: "left" }}
                      >
                        <span className="mastery-topic-info">
                          <MasteryBullet level={mastery} />
                          <span className="mastery-topic-title">
                            {l.label} {seq && <span style={{ fontSize: 10, color: "var(--accent-color)" }}>· ขั้น {seq}</span>}
                          </span>
                        </span>
                        <MasteryBadge level={mastery} score={avg} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon"><i className="fa-solid fa-mouse-pointer" /></div>
                <h4>เลือกหัวข้อจากกราฟ</h4>
                <p>เพื่อดูรายชื่อนักเรียนที่มีปัญหา</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Teaching & work progress */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="ความคืบหน้าการสอน" subtitle="เทียบกับแผน syllabus" />
          <PanelBody className="space-y-3">
            {lessons.map((l) => (
              <div key={l.id} className="flex items-center gap-3 text-sm">
                <span className={cn("w-40 shrink-0 truncate", !l.taught && "text-[var(--text-muted)]")}>{l.label}</span>
                <div className="flex-1">
                  <ProgressBar value={l.taught ? 100 : 0} color={l.taught ? "green" : "planned"} />
                </div>
                <span className="w-24 shrink-0 text-right text-xs text-[var(--text-muted)]">
                  {l.taught ? `W${l.taughtWeek}` : "รอสอน"}
                </span>
              </div>
            ))}
          </PanelBody>
        </Card>

        <Card>
          <CardHeader title="ความคืบหน้างานตามหัวข้อ" subtitle="คะแนนเฉลี่ยของห้องต่อหัวข้อ" />
          <PanelBody className="space-y-3">
            {lessons
              .filter((l) => l.taught)
              .map((l) => {
                const avg = avgs[l.id];
                return (
                  <div key={l.id} className="flex items-center gap-3 text-sm">
                    <span className="w-40 shrink-0 truncate">{l.label}</span>
                    <div className="flex-1">
                      <ProgressBar value={avg ?? 0} color={getMastery(avg, true)} />
                    </div>
                    <span className="w-24 shrink-0 text-right text-xs text-[var(--text-muted)]">
                      {avg !== null ? `Avg ${avg}%` : "ยังไม่มีงาน"}
                    </span>
                  </div>
                );
              })}
          </PanelBody>
        </Card>
      </div>
    </div>
  );
}
