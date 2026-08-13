import type { Lesson, MasteryLevel, Student } from "@/lib/types";
import { getLessonAssignments } from "@/lib/data/assignments";
import { getLessons } from "@/lib/data/lessons";

export const MASTERY_THRESHOLDS = { green: 80, yellow: 60, red: 0 } as const;

export function getMastery(score: number | undefined | null, taught: boolean): MasteryLevel {
  if (score === undefined || score === null) {
    return taught ? "red" : "planned";
  }
  if (score >= MASTERY_THRESHOLDS.green) return "green";
  if (score >= MASTERY_THRESHOLDS.yellow) return "yellow";
  return "red";
}

export function getTopicScore(student: Student, courseId: string, lessonId: string): number | null {
  const assigns = getLessonAssignments(courseId, lessonId);
  if (assigns.length === 0) return null;
  let weighted = 0;
  let totalWeight = 0;
  for (const a of assigns) {
    const g = student.assignmentGrades[a.id];
    if (g !== undefined) {
      weighted += g * a.weight;
      totalWeight += a.weight;
    }
  }
  return totalWeight > 0 ? Math.round(weighted / totalWeight) : null;
}

export interface StudentTopicScores {
  [lessonId: string]: number | null;
}

export function getStudentTopicScores(student: Student, courseId: string): StudentTopicScores {
  const scores: StudentTopicScores = {};
  for (const lesson of getLessons(courseId)) {
    scores[lesson.id] = getTopicScore(student, courseId, lesson.id);
  }
  return scores;
}

export function getStudentCourseAverage(student: Student, courseId: string): number | null {
  const scores = Object.values(getStudentTopicScores(student, courseId)).filter(
    (s): s is number => s !== null
  );
  if (scores.length === 0) return null;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

export function getLessonClassAverage(courseId: string, lessonId: string, students: Student[]): number | null {
  const scores: number[] = [];
  for (const s of students) {
    const t = getTopicScore(s, courseId, lessonId);
    if (t !== null) scores.push(t);
  }
  if (scores.length === 0) return null;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

export function getClassAverages(courseId: string, students: Student[]): Record<string, number | null> {
  const avgs: Record<string, number | null> = {};
  for (const lesson of getLessons(courseId)) {
    avgs[lesson.id] = getLessonClassAverage(courseId, lesson.id, students);
  }
  return avgs;
}

export function getGlobalClassAverage(courseId: string, students: Student[]): number {
  const avgs = Object.values(getClassAverages(courseId, students)).filter(
    (a): a is number => a !== null
  );
  if (avgs.length === 0) return 0;
  return Math.round(avgs.reduce((a, b) => a + b, 0) / avgs.length);
}

export function getStrugglingCount(students: Student[], courseId: string): number {
  return students.filter((s) => {
    const avg = getStudentCourseAverage(s, courseId);
    return avg !== null && avg < MASTERY_THRESHOLDS.yellow;
  }).length;
}