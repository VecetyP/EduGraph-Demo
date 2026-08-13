"use client";

import Link from "next/link";
import { useCourses } from "@/lib/store/course-store";
import { getSections } from "@/lib/data/courses";
import { getLessons } from "@/lib/data/lessons";
import { getSectionStudents } from "@/lib/data/students";
import { getGlobalClassAverage, getStrugglingCount } from "@/lib/analytics/mastery";
import { cn } from "@/lib/utils";

export default function CoursesPage() {
  const { courses, removeCourse } = useCourses();

  return (
    <main className="relative z-10 flex min-h-screen flex-col items-center px-6 py-10">
      <div className="w-full max-w-5xl">
        <div className="sidebar-brand" style={{ marginBottom: 32 }}>
          <div className="brand-icon">
            <i className="fa-solid fa-graduation-cap" />
          </div>
          <div>
            <h2>EduGraph</h2>
            <p className="text-secondary" style={{ fontSize: "0.85rem" }}>เลือกหรือสร้างรายวิชาเพื่อเริ่มต้น</p>
          </div>
        </div>

        <div className="section-title" style={{ justifyContent: "space-between" }}>
          <span><i className="fa-solid fa-book mr-2" style={{ color: "var(--accent-color)" }} /> รายวิชาของฉัน</span>
          <Link href="/courses/new" className="btn btn-glow" style={{ textTransform: "none", letterSpacing: 0, fontSize: "0.85rem" }}>
            <i className="fa-solid fa-plus" /> สร้างรายวิชา
          </Link>
        </div>

        <section className="multi-subject-overview" aria-labelledby="multi-subject-title">
          <div className="multi-subject-heading">
            <div>
              <h1 id="multi-subject-title">ภาพรวมแผนที่ความรู้</h1>
              <p>เปรียบเทียบจุดที่ต้องดูแลของแต่ละวิชา แล้วเปิดแผนที่ของวิชานั้นต่อได้ทันที</p>
            </div>
            <span>{courses.length} วิชา</span>
          </div>
          <div className="multi-subject-list">
            {courses.map((course) => {
              const lessons = getLessons(course.id);
              const sections = getSections(course.id);
              const students = sections[0] ? getSectionStudents(course.id, sections[0].id) : [];
              const average = students.length ? getGlobalClassAverage(course.id, students) : null;
              const taughtLessons = lessons.filter((lesson) => lesson.taught);
              const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
              const minX = Math.min(...lessons.map((lesson) => lesson.x), 0) - 44;
              const minY = Math.min(...lessons.map((lesson) => lesson.y), 0) - 52;
              const maxX = Math.max(...lessons.map((lesson) => lesson.x), 0) + 44;
              const maxY = Math.max(...lessons.map((lesson) => lesson.y), 0) + 52;
              return (
                <Link key={course.id} href={`/courses/${course.id}`} className="subject-map-row">
                  <div className="subject-map-info">
                    <span className="subject-map-dot" style={{ background: course.color }} />
                    <div>
                      <strong>{course.name}</strong>
                      <small>{course.code} · {taughtLessons.length}/{lessons.length} หัวข้อที่สอนแล้ว</small>
                    </div>
                  </div>
                  <div className="subject-map-graph" aria-label={`แผนที่ย่อของ ${course.name}: ${taughtLessons.length} จาก ${lessons.length} หัวข้อสอนแล้ว`}>
                    <svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} role="img" aria-label={`โครงสร้างหัวข้อของ ${course.name}`}>
                      {lessons.flatMap((lesson) =>
                        lesson.prereqs.map((prereqId) => {
                          const prereq = lessonById.get(prereqId);
                          if (!prereq) return null;
                          return (
                            <line
                              key={`${prereqId}-${lesson.id}`}
                              x1={prereq.x}
                              y1={prereq.y}
                              x2={lesson.x}
                              y2={lesson.y}
                              className={prereq.taught && lesson.taught ? "subject-map-edge taught" : "subject-map-edge"}
                            />
                          );
                        })
                      )}
                      {lessons.map((lesson) => (
                        <g key={lesson.id} className={lesson.taught ? "subject-map-node taught" : "subject-map-node"}>
                          <circle cx={lesson.x} cy={lesson.y} r="17" style={{ stroke: lesson.taught ? course.color : undefined }} />
                          <text x={lesson.x} y={lesson.y + 3}>{lesson.tag}</text>
                        </g>
                      ))}
                    </svg>
                  </div>
                  <div className="subject-map-status">
                    <strong>{average === null ? "ยังไม่มีคะแนน" : `${average}%`}</strong>
                    <small>{average === null ? "รอข้อมูล" : `ติดปัญหา ${getStrugglingCount(students, course.id)} คน`}</small>
                  </div>
                  <i className="fa-solid fa-arrow-right subject-map-arrow" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {courses.map((c) => {
            const sections = getSections(c.id);
            const students = sections[0] ? getSectionStudents(c.id, sections[0].id) : [];
            const avg = students.length ? getGlobalClassAverage(c.id, students) : null;
            const struggling = students.length ? getStrugglingCount(students, c.id) : 0;
            return (
              <div
                key={c.id}
                className="glass-card p-6 transition-transform"
                style={{ cursor: "default", transform: undefined }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
                    style={{ background: c.color }}
                  >
                    <i className="fa-solid fa-book-open" />
                  </div>
                  <div className="flex items-center gap-1">
                    {c.source === "user" && (
                      <button
                        onClick={() => removeCourse(c.id)}
                        className="alert-btn-action"
                        style={{ color: "var(--red-base)", background: "var(--red-soft)", borderColor: "rgba(220,38,38,0.3)" }}
                        title="ลบรายวิชา"
                      >
                        <i className="fa-solid fa-trash-can" />
                      </button>
                    )}
                  </div>
                </div>
                <h3 className="font-display mt-3 font-bold" style={{ color: "var(--text-primary)", fontSize: "1.05rem" }}>{c.name}</h3>
                <p className="text-sm mt-0.5 text-[var(--text-muted)]">
                  {c.code} · {c.term} · {c.instructor}
                </p>
                <p className="text-sm mt-2 text-[var(--text-muted)]" style={{ fontSize: "0.8rem" }}>
                  <i className="fa-solid fa-layer-group mr-1" style={{ color: "var(--accent-color)" }} />
                  {sections.length} ห้องเรียน
                  {c.source === "user" && " (วิชาที่สร้างจากไฟล์หลักสูตร · ยังไม่มีข้อมูลคะแนนสาธิต)"}
                  {students.length > 0 && (
                    <>
                      {" · "}
                      <i className="fa-solid fa-chart-line mr-1" style={{ color: "var(--green-base)" }} />
                      ค่าเฉลี่ยห้อง {avg}% · ติดปัญหา {struggling}/{students.length}
                    </>
                  )}
                </p>
                <div className="mt-4 flex gap-2">
                  <Link href={`/courses/${c.id}`} className="btn btn-glow flex-1" style={{ justifyContent: "center", textDecoration: "none", padding: "8px 0" }}>
                    <i className="fa-solid fa-chart-pie" /> เปิด
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
