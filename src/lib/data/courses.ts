import type { Course, Section } from "@/lib/types";

export const DEMO_COURSES: Course[] = [
  {
    id: "alg-calc",
    name: "Algebra & Calculus",
    code: "MATH-101",
    instructor: "Teacher Roy",
    color: "hsl(263, 90%, 65%)",
    term: "Fall 2026",
    source: "demo",
  },
  {
    id: "physics-101",
    name: "Foundations of Physics",
    code: "PHY-101",
    instructor: "Teacher Roy",
    color: "hsl(190, 90%, 60%)",
    term: "Fall 2026",
    source: "demo",
  },
];

export const DEMO_SECTIONS: Section[] = [
  { id: "alg-9a", courseId: "alg-calc", name: "9-A", capacity: 32 },
  { id: "alg-9b", courseId: "alg-calc", name: "9-B", capacity: 30 },
  { id: "phy-sec1", courseId: "physics-101", name: "SEC-1", capacity: 28 },
];

export function getCourse(id: string): Course | undefined {
  return DEMO_COURSES.find((c) => c.id === id);
}

export function getSections(courseId: string): Section[] {
  return DEMO_SECTIONS.filter((s) => s.courseId === courseId);
}