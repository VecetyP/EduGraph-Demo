import type { Lesson, Student, StrugglingStudent } from "@/lib/types";
import { getTopicScore } from "@/lib/analytics/mastery";
import { getLessons } from "@/lib/data/lessons";
import { findRootCause, topologicalOrder } from "@/lib/graph/route";

export interface StrugglingDetail {
  student: Student;
  lessonId: string;
  score: number;
}

export function getStudentsStrugglingAtLesson(
  courseId: string,
  lessonId: string,
  students: Student[],
  cutoff = 60
): Student[] {
  return students.filter((s) => {
    const score = getTopicScore(s, courseId, lessonId);
    return score !== null && score < cutoff;
  });
}

export interface StruggleMapEntry {
  lessonId: string;
  label: string;
  count: number;
  avg: number | null;
  ratio: number;
}

/** สำหรับทุก lesson ที่สอนไปแล้ว: จำนวนเด็กมีปัญหา + avg คะแนน */
export function getStruggleMap(
  courseId: string,
  lessons: Lesson[],
  students: Student[],
  cutoff = 60
): StruggleMapEntry[] {
  return lessons
    .filter((l) => l.taught)
    .map((l) => {
      const scores = students
        .map((s) => getTopicScore(s, courseId, l.id))
        .filter((s): s is number => s !== null);
      const struggling = scores.filter((s) => s < cutoff).length;
      const avgVal = scores.length
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : null;
      return {
        lessonId: l.id,
        label: l.label,
        count: struggling,
        avg: avgVal,
        ratio: students.length ? struggling / students.length : 0,
      };
    })
    .sort((a, b) => b.ratio - a.ratio);
}

/** Aggregate the earliest blocking prerequisite across a class for intervention planning. */
export function getRootCauseMap(
  courseId: string,
  students: Student[]
): StruggleMapEntry[] {
  const lessonsById = new Map(getLessons(courseId).map((lesson) => [lesson.id, lesson]));
  const grouped = new Map<string, number[]>();

  students.forEach((student) => {
    const struggle = getEarliestStruggle(student, courseId);
    if (!struggle) return;
    const scores = grouped.get(struggle.lessonId) ?? [];
    scores.push(struggle.score);
    grouped.set(struggle.lessonId, scores);
  });

  const entries: Array<[string, number[]]> = [];
  grouped.forEach((scores, lessonId) => entries.push([lessonId, scores]));
  return entries
    .map(([lessonId, scores]) => ({
      lessonId,
      label: lessonsById.get(lessonId)?.label ?? lessonId,
      count: scores.length,
      avg: Math.round(scores.reduce((sum: number, score: number) => sum + score, 0) / scores.length),
      ratio: students.length ? scores.length / students.length : 0,
    }))
    .sort((a, b) => b.count - a.count || (a.avg ?? 0) - (b.avg ?? 0));
}

/**
 * เลือกหัวข้อที่เรียนล่าสุดซึ่งยังไม่ผ่าน แล้วไล่ย้อน prereq เพื่อหาจุดเริ่มต้น
 * ของสายที่ติดขัด ใช้ชื่อเดิมไว้เพื่อไม่ให้ consumer เดิมเปลี่ยนสัญญา.
 */
export function getEarliestStruggle(student: Student, courseId: string): StrugglingDetail | null {
  const taughtOrder = topologicalOrder(getLessons(courseId))
    .filter((lesson) => lesson.taught)
    .sort((a, b) => (b.taughtWeek ?? 0) - (a.taughtWeek ?? 0));
  const target = taughtOrder.find((lesson) => {
    const score = getTopicScore(student, courseId, lesson.id);
    return score !== null && score < 60;
  });
  if (!target) return null;

  const diagnostic = findRootCause(student, courseId, target.id);
  if (!diagnostic) return null;
  return { student, lessonId: diagnostic.rootLessonId, score: diagnostic.rootScore };
}

export function getStrugglingStudents(
  courseId: string,
  students: Student[],
  cutoff = 60
): StrugglingStudent[] {
  const result: StrugglingStudent[] = [];
  students.forEach((s, index) => {
    const struggle = getEarliestStruggle(s, courseId);
    if (struggle) {
      result.push({ student: s, struggle: { lessonId: struggle.lessonId, score: struggle.score, index } });
    }
  });
  return result.sort((a, b) => a.struggle.score - b.struggle.score);
}
