import type { LearningRoute, Lesson, RouteStep, Student } from "@/lib/types";
import { getTopicScore } from "@/lib/analytics/mastery";
import { getLessons } from "@/lib/data/lessons";

export interface RootCauseDiagnostic {
  targetLessonId: string;
  rootLessonId: string;
  targetScore: number;
  rootScore: number;
  /** Ordered from the earliest unmet prerequisite through the target topic. */
  pathLessonIds: string[];
}

/** เรียงหัวข้อแบบ topological (prereq มาก่อน) สำหรับ Route เรียน */
export function topologicalOrder(lessons: Lesson[]): Lesson[] {
  const result: Lesson[] = [];
  const visited = new Set<string>();
  const visiting = new Set<string>();
  const byId = new Map(lessons.map((l) => [l.id, l]));

  const visit = (id: string) => {
    if (visited.has(id) || visiting.has(id)) return;
    visiting.add(id);
    const lesson = byId.get(id);
    if (lesson) {
      for (const p of lesson.prereqs) visit(p);
      result.push(lesson);
    }
    visiting.delete(id);
    visited.add(id);
  };

  for (const l of lessons) visit(l.id);
  return result;
}

export function getDownstreamLessons(lessonId: string, courseId: string): string[] {
  const lessons = getLessons(courseId);
  const result: string[] = [];
  const queue = [lessonId];
  while (queue.length) {
    const cur = queue.shift()!;
    for (const l of lessons) {
      if (l.prereqs.includes(cur) && !result.includes(l.id)) {
        result.push(l.id);
        queue.push(l.id);
      }
    }
  }
  return result;
}

function getPrerequisitePath(
  lessonsById: Map<string, Lesson>,
  fromId: string,
  targetId: string,
  visited = new Set<string>()
): string[] | null {
  if (fromId === targetId) return [fromId];
  if (visited.has(fromId)) return null;
  visited.add(fromId);

  const lesson = lessonsById.get(fromId);
  if (!lesson) return null;
  const lessonList: Lesson[] = [];
  lessonsById.forEach((candidate) => lessonList.push(candidate));
  for (const dependent of lessonList) {
    if (!dependent.prereqs.includes(fromId)) continue;
    const suffix = getPrerequisitePath(lessonsById, dependent.id, targetId, new Set(visited));
    if (suffix) return [fromId, ...suffix];
  }
  return null;
}

/**
 * Follow a student's weak prerequisite chain backwards from a target lesson.
 * The result is the first unmet prerequisite that blocks the selected topic,
 * rather than simply the topic with the lowest score in the gradebook.
 */
export function findRootCause(
  student: Student,
  courseId: string,
  targetLessonId: string,
  cutoff = 60
): RootCauseDiagnostic | null {
  const lessons = getLessons(courseId);
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const target = byId.get(targetLessonId);
  const targetScore = getTopicScore(student, courseId, targetLessonId);
  if (!target || targetScore === null || targetScore >= cutoff) return null;

  let current = target;
  const backwards = [target.id];
  const seen = new Set<string>([target.id]);

  while (current.prereqs.length) {
    const weakPrerequisites = current.prereqs
      .map((id) => ({ lesson: byId.get(id), score: getTopicScore(student, courseId, id) }))
      .filter((entry): entry is { lesson: Lesson; score: number } => entry.lesson !== undefined && entry.score !== null && entry.score < cutoff)
      .sort((a, b) => a.score - b.score);

    const next = weakPrerequisites[0]?.lesson;
    if (!next || seen.has(next.id)) break;
    current = next;
    seen.add(current.id);
    backwards.push(current.id);
  }

  const rootLessonId = current.id;
  const rootScore = getTopicScore(student, courseId, rootLessonId) ?? targetScore;
  const pathLessonIds = getPrerequisitePath(byId, rootLessonId, target.id) ?? [...backwards].reverse();

  return { targetLessonId, rootLessonId, targetScore, rootScore, pathLessonIds };
}

/**
 * สร้าง Route เรียนแต่ละคน: master แล้ว -> unlocked -> blocked -> goal
 * goal = หัวข้อปลายทาง (หัวข้อล่าสุดของ course)
 */
export function buildLearningRoute(
  student: Student,
  courseId: string,
  targetLessonId: string
): LearningRoute {
  const lessons = getLessons(courseId);
  const order = topologicalOrder(lessons);
  const goal = lessons.find((l) => l.id === targetLessonId);

  const steps: RouteStep[] = order.map((l) => {
    const score = getTopicScore(student, courseId, l.id);
    const mastered = score !== null && score >= 60;
    const prereqOk = l.prereqs.every((p) => {
      const ps = getTopicScore(student, courseId, p);
      return ps !== null && ps >= 60;
    });
    let kind: RouteStep["kind"] = "blocked";
    if (l.id === targetLessonId) kind = "goal";
    else if (mastered) kind = "mastered";
    else if (prereqOk && l.taught) kind = "unlocked";
    else if (prereqOk && !l.taught) kind = "unlocked";

    return { lessonId: l.id, label: l.label, kind, score: score ?? 0 };
  });

  const failingCount = order.filter((l) => {
    const score = getTopicScore(student, courseId, l.id);
    return score !== null && score < 60;
  }).length;

  return {
    goal: goal ? goal.label : "—",
    steps,
    failingCount,
  };
}

/** แสดงเฉพาะเส้นที่เกี่ยวข้องกับเป้าหมาย (ไม่รวมสาขาที่ไม่ผ่านทาง) */
export function getRoutePathIds(steps: RouteStep[]): string[] {
  const ids: string[] = [];
  for (const s of steps) {
    if (s.kind !== "blocked") ids.push(s.lessonId);
  }
  return ids.length ? ids : steps.map((s) => s.lessonId);
}
