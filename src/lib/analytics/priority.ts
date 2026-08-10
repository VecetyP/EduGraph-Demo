import type { PriorityResult, Student } from "@/lib/types";
import { getCourseAssignments, getLessonAssignments } from "@/lib/data/assignments";
import { getLessons } from "@/lib/data/lessons";

export interface PriorityWeights {
  severity: number;
  blocked: number;
  regression: number;
  timeliness: number;
}

export const DEFAULT_WEIGHTS: PriorityWeights = {
  severity: 0.4,
  blocked: 0.3,
  regression: 0.2,
  timeliness: 0.1,
};

/**
 * คะแนนความเร่งด่วน 0-100 สำหรับจัดลำดับเด็ก (Focus Queue)
 * - severity  : ความรุนแรงของหัวข้อที่คะแนนต่ำ (< 60)   w=0.4
 * - blocked   : หัวข้อปลายทางที่ยังเข้าถึงไม่ได้เพราะ prereq ไม่ผ่าน  w=0.3
 * - regression: คะแนนช่วงหลังตกลงเทียบกับช่วงแรกของงาน  w=0.2
 * - timeliness: ใกล้กำหนดส่งงาน/สอบแค่ไหน                w=0.1
 */
export function getStudentPriority(
  student: Student,
  courseId: string,
  currentWeek: number,
  weights: PriorityWeights = DEFAULT_WEIGHTS
): PriorityResult {
  const lessons = getLessons(courseId);
  const taughtLessons = lessons.filter((l) => l.taught);

  // 1) severity — คะแนนต่ำกว่ามาตรฐาน 60 แค่ไหน
  let deficiencySum = 0;
  let severityCount = 0;
  let topWeak: { id: string; score: number } | null = null;
  for (const l of taughtLessons) {
    const grade = getTopicGrade(student, courseId, l.id);
    if (grade === null) continue;
    const val = Math.max(0, 60 - grade);
    if (val > 0) {
      deficiencySum += val;
      severityCount++;
      if (!topWeak || grade < topWeak.score) topWeak = { id: l.id, score: grade };
    }
  }
  const severity = severityCount ? Math.min(1, deficiencySum / (severityCount * 60)) : 0;

  // 2) blocked — downstream topics ที่ถูกจุดอ่อนปิดกั้น
  const blocked = countBlockedDownstream(student, courseId);

  // 3) regression — เปรียบเทียบครึ่งแรก vs ครึ่งหลังของ assignment ทั้งหมด
  const regression = computeRegression(student, courseId);

  // 4) timeliness — อิงกับงานที่ยังไม่ได้ส่งของหัวข้อที่ยังไม่ผ่าน
  const upcoming = lessons.filter((l) => !l.taught).length;
  const timeliness = upcoming > 0 ? Math.min(1, currentWeek / 16) : 0;

  const total = Math.round(
    (weights.severity * severity + weights.blocked * blocked + weights.regression * regression + weights.timeliness * timeliness) * 100
  );

  return {
    student,
    severityScore: Math.round(severity * 100) / 100,
    blockedCount: Math.round(blocked * 10),
    regression: Math.round(regression * 100) / 100,
    timeliness: Math.round(timeliness * 100) / 100,
    total,
    rank: 0,
    topWeakLessonId: topWeak ? topWeak.id : taughtLessons[0]?.id ?? "",
  };
}

export function rankStudents(
  students: Student[],
  courseId: string,
  currentWeek: number,
  weights: PriorityWeights = DEFAULT_WEIGHTS
): PriorityResult[] {
  return students
    .map((s) => getStudentPriority(s, courseId, currentWeek, weights))
    .sort((a, b) => b.total - a.total)
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

// ---------------------------------------------------------------- helpers

function getTopicGrade(student: Student, courseId: string, lessonId: string): number | null {
  const assigns = getLessonAssignments(courseId, lessonId);
  if (assigns.length === 0) return null;
  let sum = 0;
  let w = 0;
  for (const a of assigns) {
    const g = student.assignmentGrades[a.id];
    if (g !== undefined) {
      sum += g * a.weight;
      w += a.weight;
    }
  }
  return w ? Math.round(sum / w) : null;
}

/** นับสาขาเส้นทางกลางน้ำที่ยังถูกปิดไว้ (normalized 0-1) */
function countBlockedDownstream(student: Student, courseId: string): number {
  const lessons = getLessons(courseId);
  const pass: Set<string> = new Set();
  for (const l of lessons) {
    const g = getTopicGrade(student, courseId, l.id);
    if (g !== null && g >= 60) pass.add(l.id);
  }
  let blocked = 0;
  for (const l of lessons) {
    if (pass.has(l.id)) continue;
    const prereqPassed = l.prereqs.every((p) => pass.has(p));
    if (!prereqPassed) blocked++;
  }
  return Math.min(1, blocked / Math.max(lessons.length, 1));
}

function computeRegression(student: Student, courseId: string): number {
  const all = getCourseAssignments(courseId)
    .filter((a) => student.assignmentGrades[a.id] !== undefined)
    .sort((a, b) => a.dueWeek - b.dueWeek);
  if (all.length < 3) return 0;
  const mid = Math.floor(all.length / 2);
  const first = all.slice(0, mid);
  const second = all.slice(mid);
  const avg = (list: typeof all) =>
    list.reduce((s, a) => s + (student.assignmentGrades[a.id] ?? 0), 0) / list.length;
  const diff = avg(first) - avg(second); // >0 = แย่ลง
  return Math.max(0, Math.min(1, diff / 40));
}