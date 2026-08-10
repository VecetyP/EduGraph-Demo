import type { Lesson, Pacing } from "@/lib/types";

export function getCurriculumPacing(
  lessons: Lesson[],
  currentWeek: number,
  totalWeeks: number
): Pacing {
  const taught = lessons.filter((l) => l.taught);
  const taughtWeeks = taught.reduce((a, l) => a + l.estimatedWeeks, 0);
  const plannedWeeks = lessons.reduce((a, l) => a + l.estimatedWeeks, 0);
  const elapsedWeeks = Math.min(currentWeek, totalWeeks);

  const delta = Math.round((elapsedWeeks - taughtWeeks) * 10) / 10;
  const progressPercent = Math.min(100, Math.round((taughtWeeks / Math.max(plannedWeeks, 1)) * 100));

  let level: "green" | "yellow" | "red" = "green";
  let statusText = `ตามแผน (+${Math.abs(delta)} สัปดาห์)`;
  let description = `เรียนแล้ว ${taughtWeeks} สัปดาห์ จากแผน ${plannedWeeks} สัปดาห์ — อยู่ในกรอบของ syllabus`;

  if (delta > 0.5) {
    level = "yellow";
    statusText = `ล่าช้า ${delta} สัปดาห์`;
    description = `เนื้อหาที่สอนช้ากว่ากรอบเวลา ${delta} สัปดาห์ — แนะนำเพิ่ม self-learning หรือลดหลักขอบล่าง`;
  } else if (delta < -0.5) {
    level = "green";
    statusText = `ล้ำหน้า ${Math.abs(delta)} สัปดาห์`;
    description = "สอนเร็วกว่ากรอบ syllabus — ใช้เวลาส่วนเกินทำ review และข้อสอบเสริม";
  }

  return {
    elapsedWeeks,
    taughtWeeks,
    totalWeeks: plannedWeeks,
    delta,
    progressPercent,
    level,
    statusText,
    description,
  };
}