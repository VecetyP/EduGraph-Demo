import type { Student } from "@/lib/types";
import { getStudentCourseAverage, getStudentTopicScores } from "@/lib/analytics/mastery";
import { getLesson } from "@/lib/data/lessons";

export interface LlmStudentSummary {
  summary: string;
  keyStruggles: string[];
  recommendedActions: string[];
  overall: number | null;
}

/**
 * MOCK LLM — ในโปรดักชันจริงจะเรียก LLM ผ่าน /api/llm/summary
 * ที่นี่สร้างจากสัญญาณ: assignment grades + self-report (1-5) ต่อหัวข้อ
 */
export async function generateStudentSummary(student: Student, courseId: string): Promise<LlmStudentSummary> {
  const scores = getStudentTopicScores(student, courseId);
  const overall = getStudentCourseAverage(student, courseId);

  const weakTopics: Array<{ id: string; score: number; self: number | null }> = [];
  for (const [lessonId, score] of Object.entries(scores)) {
    if (score === null || score >= 60) continue;
    const self = student.signals[lessonId]?.selfReport ?? null;
    weakTopics.push({ id: lessonId, score, self });
  }
  weakTopics.sort((a, b) => a.score - b.score);

  const keyStruggles = weakTopics.slice(0, 3).map((t) => {
    const meta = getLesson(t.id);
    const confidence = t.self !== null && t.self <= 2 ? " + ความเข้าใจตัวเองต่ำ (1-2/5)" : "";
    return `${meta?.label ?? t.id} (${t.score} คะแนน${confidence})`;
  });

  const recommendedActions = weakTopics.slice(0, 3).map((t) => {
    const meta = getLesson(t.id);
    const blockedPrereq = (meta?.prereqs ?? []).filter((p) => {
      const ps = scores[p];
      return ps !== null && ps < 60;
    });
    return blockedPrereq.length
      ? `กลับไปทบทวน prereq: ${blockedPrereq.map((p) => getLesson(p)?.label ?? p).join(", ")} ก่อน`
      : `ให้แบบฝึกหัดวินิจฉัยสั้นใน ${meta?.label ?? t.id} แล้วไต่ระดับความยาก`;
  });

  const conclusion = overall === null ? "" : overall >= 80 ? "ภาพรวมดีมาก" : overall >= 60 ? "ภาพรวมอยู่ในเกณฑ์" : "ภาพรวมต่ำกว่าเกณฑ์";
  const struggleText = weakTopics.length
    ? ` จุดที่ต้องจัดการก่อน: ${keyStruggles.slice(0, 2).join(" และ ")}.`
    : " ไม่พบหัวข้อที่มีปัญหาเด่นชัด เน้นขยายความท้าทายล่วงหน้า.";

  return {
    summary: `${student.name} — คะแนนรวม ${overall ?? "—"}% (${conclusion}).${struggleText}`,
    keyStruggles,
    recommendedActions,
    overall,
  };
}

export interface GeneratedQuestion {
  id: string;
  problem: string;
  difficulty: "easy" | "medium" | "hard";
  answer: string;
}

export interface GeneratedPractice {
  studentName: string;
  lessonId: string;
  title: string;
  questions: GeneratedQuestion[];
}

const QUESTION_SEEDS: Record<string, Array<{ problem: string; answer: string; difficulty: GeneratedQuestion["difficulty"] }>> = {
  ARITH: [
    { problem: "คำนวณ 48 / 6 x 2 + 7 ตามลำดับการดำเนินการ", answer: "23", difficulty: "easy" },
    { problem: "แปลง 3/4 เป็นทศนิยมและเปอร์เซ็นต์", answer: "0.75 และ 75%", difficulty: "easy" },
    { problem: "|-12| + 5 = ?", answer: "17", difficulty: "easy" },
    { problem: "คำนวณ (2/3 + 1/6) x 12", answer: "10", difficulty: "medium" },
  ],
  ALG_PRE: [
    { problem: "ทำให้ง่าย: 3(x + 4) - 2x", answer: "x + 12", difficulty: "easy" },
    { problem: "ถ้า a/b = 4/5 และ b = 40 จงหา a", answer: "32", difficulty: "medium" },
    { problem: "จัดรูป: 7y - (3 - 2y)", answer: "9y - 3", difficulty: "easy" },
  ],
  EQ_LIN: [
    { problem: "แก้สมการ: 5x - 3 = 2x + 9", answer: "x = 4", difficulty: "easy" },
    { problem: "เส้นตรงผ่านจุด (0, 3) ความชัน 2", answer: "y = 2x + 3", difficulty: "medium" },
    { problem: "แก้: |2x - 1| = 7", answer: "x = 4 หรือ x = -3", difficulty: "hard" },
  ],
  INEQ: [
    { problem: "แก้: 3 - 2x >= 7", answer: "x <= -2", difficulty: "easy" },
    { problem: "อสมการประกอบ: -3 < 2x + 1 <= 5", answer: "-2 < x <= 2", difficulty: "medium" },
    { problem: "แสดงคำตอบ x/4 + 2 < 5 บนเส้นจำนวน", answer: "x < 12", difficulty: "easy" },
  ],
  EQ_SYS: [
    { problem: "แก้ระบบ: x + y = 10 และ x - y = 4", answer: "x = 7, y = 3", difficulty: "easy" },
    { problem: "แทนค่า: y = 2x - 1; 3x + y = 14", answer: "x = 3, y = 5", difficulty: "medium" },
    { problem: "ผลรวม 2 จำนวน = 24 ผลต่าง = 6 จงหาจำนวนทั้งสอง", answer: "15 และ 9", difficulty: "medium" },
  ],
  EQ_QUAD: [
    { problem: "แยกตัวประกอบ: x^2 - 5x + 6 = 0", answer: "x = 2, 3", difficulty: "easy" },
    { problem: "ใช้สูตรกำลังสอง: 2x^2 + 3x - 2 = 0", answer: "x = 0.5, -2", difficulty: "medium" },
    { problem: "หาจุดยอดของ y = x^2 - 4x + 3", answer: "(2, -1)", difficulty: "hard" },
  ],
  FUNC: [
    { problem: "f(x) = x^2 - 1 จงหา f(3) และ f(-2)", answer: "8 และ 3", difficulty: "easy" },
    { problem: "หา domain ของ f(x) = 1/(x - 2)", answer: "x != 2", difficulty: "medium" },
    { problem: "f(x) = 2x, g(x) = x + 1 จงหา f(g(2))", answer: "6", difficulty: "medium" },
  ],
  EXP_LOG: [
    { problem: "log2 8 + log2 16 = ?", answer: "7", difficulty: "easy" },
    { problem: "แก้: 2^x = 32", answer: "x = 5", difficulty: "easy" },
    { problem: "จัดรูป log(a^2 b) - 2 log a", answer: "log b", difficulty: "hard" },
  ],
  LIMIT: [
    { problem: "lim x->2 ของ (x^2 - 4)/(x - 2)", answer: "4", difficulty: "medium" },
    { problem: "lim x->0 ของ sin(x)/x", answer: "1", difficulty: "medium" },
    { problem: "f(x) = x^2 ต่อเนื่องที่ x = 1 หรือไม่", answer: "ต่อเนื่อง", difficulty: "easy" },
  ],
  DERIV: [
    { problem: "หา d/dx ของ x^3 + 2x - 5", answer: "3x^2 + 2", difficulty: "easy" },
    { problem: "กฎผลคูณ: d/dx (x^2 sin x)", answer: "2x sin x + x^2 cos x", difficulty: "hard" },
    { problem: "slope ของเส้นสัมผัส y = x^2 ที่ x = 3", answer: "6", difficulty: "medium" },
  ],
  KIN: [
    { problem: "รถวิ่ง 100 เมตรใน 8 วินาที จงหาความเร็วเฉลี่ย", answer: "12.5 m/s", difficulty: "easy" },
    { problem: "v = u + at, ถ้า u = 0, a = 2, t = 5 จงหา v", answer: "10 m/s", difficulty: "easy" },
  ],
  VEC: [
    { problem: "แยกเวกเตอร์ขนาด 10 N ทำมุม 30 องศาออกเป็นองค์ประกอบ", answer: "8.66 N และ 5 N", difficulty: "medium" },
  ],
  NEWT: [
    { problem: "มวล 5 kg แรง 20 N จงควงหา F = ma", answer: "a = 4 m/s^2", difficulty: "easy" },
  ],
  ENERGY: [
    { problem: "งานจากการลาก 50 N เป็นระยะ 3 เมตร", answer: "150 J", difficulty: "easy" },
  ],
  MOM: [
    { problem: "โมเมนตัมของมวล 4 kg ความเร็ว 5 m/s", answer: "20 kg.m/s", difficulty: "easy" },
  ],
  CIRC: [
    { problem: "ความเร่งสู่ศูนย์กลางของ r = 2 m, v = 4 m/s", answer: "8 m/s^2", difficulty: "medium" },
  ],
  OSC: [
    { problem: "คาบของสปริง k = 100 N/m, m = 1 kg", answer: "~0.63 s", difficulty: "hard" },
  ],
  WAV: [
    { problem: "v = f x lambda, f = 50 Hz, lambda = 2 m", answer: "100 m/s", difficulty: "easy" },
  ],
};

/** MOCK LLM — สร้างแบบฝึกหัดรายบุคคลจากหัวข้อที่อ่อน */
export async function generatePracticeSet(
  student: Student,
  courseId: string,
  lessonId: string,
  count = 4
): Promise<GeneratedPractice> {
  const lesson = getLesson(lessonId);
  const seeds = (QUESTION_SEEDS[lessonId] ?? []).slice(0, count);
  const pool = seeds.length ? seeds : [{ problem: "ฝึกโจทย์พื้นฐานของหัวข้อนี้เพิ่มเติม(ใช้ similar question จากข้อสอบ)", answer: "ตรวจจากแนวเฉลย", difficulty: "medium" as const }];

  return {
    studentName: student.name,
    lessonId,
    title: `${lesson?.label ?? lessonId} — ชุดวินิจฉัยรายบุคคล`,
    questions: pool.map((q, i) => ({
      id: `${lessonId}-q${i + 1}`,
      problem: q.problem,
      answer: q.answer,
      difficulty: q.difficulty,
    })),
  };
}