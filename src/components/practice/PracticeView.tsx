"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { MasteryBadge } from "@/components/ui/MasteryBadge";
import { getSections } from "@/lib/data/courses";
import { getSectionStudents, getStudent } from "@/lib/data/students";
import { getLessons } from "@/lib/data/lessons";
import { getMastery, getTopicScore } from "@/lib/analytics/mastery";
import { generatePracticeSet, type GeneratedPractice } from "@/lib/llm/mock";
import { getEarliestStruggle } from "@/lib/analytics/struggling";
import { findRootCause } from "@/lib/graph/route";
import { cn } from "@/lib/utils";

const DIFFICULTY_COLOR: Record<string, string> = {
  easy: "var(--green-base)",
  medium: "var(--yellow-base)",
  hard: "var(--red-base)",
};

export default function PracticeView({ courseId, presetStudentId, sectionId: presetSectionId }: { courseId: string; presetStudentId?: string; sectionId?: string }) {
  const sections = getSections(courseId);
  const [sectionId, setSectionId] = useState(presetSectionId ?? sections[0]?.id ?? "");
  const [selectedStudentId, setSelectedStudentId] = useState(presetStudentId ?? "");
  const [lessonId, setLessonId] = useState<string>("");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedPractice | null>(null);

  const students = getSectionStudents(courseId, sectionId);
  const lessons = getLessons(courseId);
  const student = getStudent(selectedStudentId);

  useEffect(() => {
    if (!students.some((item) => item.id === selectedStudentId)) {
      setSelectedStudentId(students[0]?.id ?? "");
      setResult(null);
    }
  }, [students, selectedStudentId]);

  useEffect(() => {
    if (student && !lessonId) {
      const struggle = getEarliestStruggle(student, courseId);
      setLessonId(struggle?.lessonId ?? "");
    }
  }, [student, courseId, lessonId]);

  const weakLesson = student ? getEarliestStruggle(student, courseId) : null;
  const selectedDiagnostic = student && lessonId ? findRootCause(student, courseId, lessonId) : null;
  const rootLesson = selectedDiagnostic ? lessons.find((lesson) => lesson.id === selectedDiagnostic.rootLessonId) : null;
  const targetLesson = selectedDiagnostic ? lessons.find((lesson) => lesson.id === selectedDiagnostic.targetLessonId) : null;

  const generate = async () => {
    if (!student || !lessonId) return;
    setGenerating(true);
    setResult(null);
    const practice = await generatePracticeSet(student, courseId, lessonId);
    setResult(practice);
    setGenerating(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Card>
        <CardHeader
          title="สร้างแบบฝึกหัดรายบุคคล"
          subtitle="เลือกนักเรียนและหัวข้อ ระบบสาธิตร่างชุดข้อวินิจฉัยให้ครูตรวจทานก่อนใช้"
          right={
            <span className="mastery-score-badge" style={{ background: "var(--accent-soft)", color: "var(--accent-color)" }}>
              <i className="fa-solid fa-wand-magic-sparkles mr-1" /> แบบสาธิต
            </span>
          }
        />
        <div className="p-6">
          <div className={cn("gap-card")} style={{ gap: 14 }}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <label className="block form-group">
                <span className="form-label" style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 6, display: "block" }}>ห้องเรียน</span>
                <select className="form-input" style={{ width: "100%" }} value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
                  {sections.map((s) => (
                    <option key={s.id} value={s.id}>ห้อง {s.name}</option>
                  ))}
                </select>
              </label>
              <label className="block form-group">
                <span className="form-label" style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 6, display: "block" }}>นักเรียน</span>
                <select className="form-input" style={{ width: "100%" }} value={selectedStudentId} onChange={(e) => setSelectedStudentId(e.target.value)}>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </label>
              <label className="block form-group">
                <span className="form-label" style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 6, display: "block" }}>หัวข้อ (Topic)</span>
                <select className="form-input" style={{ width: "100%" }} value={lessonId} onChange={(e) => setLessonId(e.target.value)}>
                  <option value="">— เลือก —</option>
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                      {weakLesson?.lessonId === l.id ? " (จุดอ่อน)" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex items-end">
                <button
                  className="btn btn-glow w-100"
                  disabled={!student || !lessonId || generating}
                  onClick={generate}
                >
                  {generating ? (
                    <>
                      <i className="fa-solid fa-spinner animate-spin" /> กำลังสร้างแบบฝึก...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-wand-magic-sparkles" /> สร้างแบบฝึก
                    </>
                  )}
                </button>
              </div>
            </div>

            {student && weakLesson && (
              <p className="text-sm" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                <i className="fa-solid fa-lightbulb mr-1" style={{ color: "var(--yellow-base)" }} />
                แนะนำเริ่มจาก <b style={{ color: "var(--red-base)" }}>{lessons.find((lesson) => lesson.id === weakLesson.lessonId)?.label ?? "หัวข้อนี้"}</b> (คะแนน {weakLesson.score}%) ก่อน แล้วค่อยกลับไปฝึกหัวข้อปัจจุบัน
              </p>
            )}
          </div>
        </div>
      </Card>

      {result && (
        <Card className="printable-handout">
          <CardHeader
            title={result.title}
            subtitle={`สำหรับ ${result.studentName} · ครูตรวจทานและพิมพ์ใช้งานได้ทันที`}
            right={
              <div className="handout-actions">
                <button className="btn btn-outline" style={{ padding: "6px 12px", fontSize: "0.78rem" }} onClick={() => window.print()}>
                  <i className="fa-solid fa-print" /> พิมพ์ใบงาน
                </button>
                <button className="btn btn-outline" style={{ padding: "6px 12px", fontSize: "0.78rem" }} onClick={() => setResult(null)}>
                  <i className="fa-solid fa-rotate-left" /> สร้างใหม่
                </button>
              </div>
            }
          />
          <div className="scroll-content" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="handout-brief">
              <div>
                <span>จุดเริ่มต้นที่ควรทบทวน</span>
                <strong>{rootLesson?.label ?? "หัวข้อที่เลือก"}</strong>
              </div>
              <div>
                <span>เส้นทางกลับสู่หัวข้อเป้าหมาย</span>
                <strong>{selectedDiagnostic ? selectedDiagnostic.pathLessonIds.map((id) => lessons.find((lesson) => lesson.id === id)?.label ?? id).join(" → ") : targetLesson?.label ?? "—"}</strong>
              </div>
            </div>
            {result.questions.map((q, i) => (
              <div key={q.id} className="gap-card" style={{ background: "transparent" }}>
                <div className="gap-card-header">
                  <span className="gap-card-title" style={{ fontWeight: 600 }}>
                    <span
                      className="syllabus-seq"
                      style={{ marginRight: 8 }}
                    >
                      {i + 1}
                    </span>
                    {q.problem}
                  </span>
                  <span className="mastery-score-badge" style={{ color: DIFFICULTY_COLOR[q.difficulty], background: `${DIFFICULTY_COLOR[q.difficulty]}14` }}>
                    {q.difficulty}
                  </span>
                </div>
                <details className="handout-answer" style={{ marginTop: 8 }}>
                  <summary className="text-sm" style={{ cursor: "pointer", color: "var(--text-muted)", fontSize: "0.78rem" }}>
                    เฉลย
                  </summary>
                  <p className="text-sm mt-2" style={{ color: "var(--green-base)", fontSize: "0.85rem" }}>{q.answer}</p>
                </details>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
