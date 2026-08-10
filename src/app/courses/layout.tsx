"use client";

import { CourseProvider } from "@/lib/store/course-store";

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return <CourseProvider>{children}</CourseProvider>;
}