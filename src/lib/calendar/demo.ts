import { getCourseAssignments } from "@/lib/data/assignments";
import { getLessons } from "@/lib/data/lessons";

export interface CalendarEvent {
  id: string;
  week: number;
  day: string;
  title: string;
  kind: "teach" | "assignment" | "exam" | "review";
  lessonId?: string;
}

const DAYS = ["จ.", "อ.", "พ.", "พฤ.", "ศ."];

export function getCourseCalendar(courseId: string): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const lessons = getLessons(courseId);

  for (const l of lessons) {
    if (l.taught && l.taughtWeek) {
      events.push({
        id: `teach-${l.id}`,
        week: l.taughtWeek,
        day: DAYS[0],
        title: `สอน: ${l.label} (${l.hours} ชม.)`,
        kind: "teach",
        lessonId: l.id,
      });
      events.push({
        id: `review-${l.id}`,
        week: l.taughtWeek,
        day: DAYS[1],
        title: `ทบทวน + ทำแบบฝึก: ${l.label}`,
        kind: "review",
        lessonId: l.id,
      });
    }
  }

  for (const a of getCourseAssignments(courseId)) {
    events.push({
      id: `ass-${a.id}`,
      week: a.dueWeek,
      day: DAYS[a.type === "Exam" ? 3 : 2],
      title: `${a.type === "Exam" ? "สอบ" : "ส่งงาน"}: ${a.title}`,
      kind: a.type === "Exam" ? "exam" : "assignment",
      lessonId: a.lessonId,
    });
  }

  return events.sort((a, b) => a.week - b.week || DAYS.indexOf(a.day) - DAYS.indexOf(b.day));
}

export const SEMESTER_WEEKS = 16;
export const CURRENT_WEEK = 14;