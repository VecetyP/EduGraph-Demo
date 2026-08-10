export type MasteryLevel = "green" | "yellow" | "red" | "planned";

export type AssessmentType = "Homework" | "Quiz" | "Exam";

export interface Course {
  id: string;
  name: string;
  code: string;
  instructor: string;
  color: string;
  term: string;
  createdAt?: string;
  source: "demo" | "user";
}

export interface Section {
  id: string;
  courseId: string;
  name: string;
  capacity: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  tag: string;
  label: string;
  x: number;
  y: number;
  prereqs: string[];
  hours: number;
  estimatedWeeks: number;
  taught: boolean;
  taughtWeek: number | null;
  desc: string;
  guidance: string;
  subtopics: string[];
  assessments: Assessment[];
}

export interface Assessment {
  name: string;
  weight: number;
}

export interface Assignment {
  id: string;
  courseId: string;
  lessonId: string;
  title: string;
  type: AssessmentType;
  weight: number;
  dueWeek: number;
}

export interface UnderstandingSignal {
  selfReport: number; // 1-5 หลังจบคลาส
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  courseId: string;
  sectionId: string;
  assignmentGrades: Record<string, number>;
  signals: Record<string, UnderstandingSignal>;
}

export interface StrugglingStudent {
  student: Student;
  struggle: { lessonId: string; score: number; index: number };
}

export interface Pacing {
  elapsedWeeks: number;
  taughtWeeks: number;
  totalWeeks: number;
  delta: number;
  progressPercent: number;
  statusText: string;
  level: "green" | "yellow" | "red";
  description: string;
}

export interface RouteStep {
  lessonId: string;
  label: string;
  kind: "mastered" | "unlocked" | "blocked" | "goal";
  score: number;
}

export interface LearningRoute {
  goal: string;
  steps: RouteStep[];
  failingCount: number;
}

export interface PriorityResult {
  student: Student;
  severityScore: number; // 0-1
  blockedCount: number;
  regression: number;
  timeliness: number;
  total: number; // 0-100
  rank: number;
  topWeakLessonId: string;
}