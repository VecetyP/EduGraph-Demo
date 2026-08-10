import type { Lesson } from "@/lib/types";
import { getLessons } from "@/lib/data/lessons";

export interface SyllabusExtract {
  courseName: string;
  courseCode: string;
  lessons: Array<{
    id: string;
    label: string;
    hours: number;
    subtopics: string[];
    prereqs: string[];
    assessments: Array<{ name: string; weight: number }>;
    estimatedWeeks: number;
  }>;
}

/**
 * MOCK OCR + LLM parse
 * ในโปรดักชันจริง: ไฟล์ PDF -> pdf.js/Tesseract -> LLM -> โครงสร้างนี้
 * สำหรับ Demo: ใช้ template ของ DEMO_COURSES เพื่อจำลองผลลัพธ์
 */
export async function parseSyllabusFile(_file: File): Promise<SyllabusExtract> {
  await new Promise((r) => setTimeout(r, 900));
  return templateSyllabus();
}

export async function parseSyllabusText(text: string): Promise<SyllabusExtract> {
  await new Promise((r) => setTimeout(r, 700));
  const lines = text.split("\n").filter((l) => l.trim().length > 0);
  if (lines.length === 0) return templateSyllabus();

  const courseName = lines[0]?.trim() ?? "รายวิชาใหม่";
  return {
    courseName,
    courseCode: `C-${Math.floor(100 + Math.random() * 900)}`,
    lessons: templateSyllabus().lessons.map((l, i) => ({
      ...l,
      id: `L${i + 1}`,
      label: `${l.label} (adapt)`,
    })),
  };
}

export function templateSyllabus(): SyllabusExtract {
  const source = getLessons("alg-calc");
  return {
    courseName: "Algebra & Calculus",
    courseCode: "MATH-101",
    lessons: source.map((l: Lesson) => ({
      id: l.id,
      label: l.label,
      hours: l.hours,
      subtopics: l.subtopics,
      prereqs: l.prereqs,
      assessments: l.assessments,
      estimatedWeeks: l.estimatedWeeks,
    })),
  };
}