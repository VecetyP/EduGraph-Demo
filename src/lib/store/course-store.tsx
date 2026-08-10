"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Course } from "@/lib/types";
import { DEMO_COURSES, getSections } from "@/lib/data/courses";
import { registerLessons } from "@/lib/data/lessons";

const STORAGE_KEY = "edugraph-user-courses";

export interface StoreCourse extends Course {
  lessons: Array<{
    id: string;
    label: string;
    hours: number;
    subtopics: string[];
    prereqs: string[];
    assessments: Array<{ name: string; weight: number }>;
    estimatedWeeks: number;
    tag?: string;
  }>;
}

interface CourseStore {
  courses: StoreCourse[];
  addCourse: (c: Omit<StoreCourse, "source" | "createdAt">) => StoreCourse;
  removeCourse: (id: string) => void;
}

const CourseContext = createContext<CourseStore | null>(null);

function load(): StoreCourse[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoreCourse[]) : [];
  } catch {
    return [];
  }
}

export function CourseProvider({ children }: { children: React.ReactNode }) {
  const [userCourses, setUserCourses] = useState<StoreCourse[]>([]);

  useEffect(() => {
    const stored = load();
    stored.forEach((c) => registerLessons(c.id, c.lessons));
    setUserCourses(stored);
  }, []);

  const addCourse = useCallback((c: Omit<StoreCourse, "source" | "createdAt">) => {
    const full: StoreCourse = { ...c, source: "user", createdAt: new Date().toISOString() };
    registerLessons(full.id, full.lessons);
    setUserCourses((prev) => {
      const next = [...prev, full];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    return full;
  }, []);

  const removeCourse = useCallback((id: string) => {
    setUserCourses((prev) => {
      const next = prev.filter((c) => c.id !== id);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<CourseStore>(
    () => ({
      courses: [
        ...userCourses,
        ...DEMO_COURSES.map((c) => ({
          ...c,
          lessons: [] as StoreCourse["lessons"],
        })),
      ],
      addCourse,
      removeCourse,
    }),
    [userCourses, addCourse, removeCourse]
  );

  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>;
}

export function useCourses(): CourseStore {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error("useCourses must be used within CourseProvider");
  return ctx;
}