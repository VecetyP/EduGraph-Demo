"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useCourses } from "@/lib/store/course-store";
import { getSectionStudents } from "@/lib/data/students";
import { getSections } from "@/lib/data/courses";
import { getLessons } from "@/lib/data/lessons";
import { getGlobalClassAverage, getStrugglingCount } from "@/lib/analytics/mastery";
import { getCurriculumPacing } from "@/lib/analytics/pacing";
import { CURRENT_WEEK, SEMESTER_WEEKS } from "@/lib/calendar/demo";

const TITLES: Record<string, { title: string; subtitle: string }> = {
  "": { title: "ภาพรวมห้องเรียน", subtitle: "จุดที่ควรช่วยก่อน" },
  "/syllabus": { title: "หลักสูตรและหัวข้อ", subtitle: "ลำดับบทเรียนและ prereq" },
  "/map": { title: "แผนที่ความรู้", subtitle: "เส้นทางและจุดคอขวด" },
  "/calendar": { title: "ปฏิทินการสอน", subtitle: "ติดตามแผนรายสัปดาห์" },
  "/students": { title: "นักเรียนรายคน", subtitle: "คะแนนและคำแนะนำ" },
  "/assignments": { title: "งานและคะแนน", subtitle: "งานที่ผูกกับหัวข้อ" },
  "/gradebook": { title: "ตารางคะแนน", subtitle: "คะแนนตามหัวข้อ" },
  "/reports": { title: "รายงานวิชาการ", subtitle: "สรุปสำหรับครูและผู้ปกครอง" },
  "/practice": { title: "สร้างแบบฝึก", subtitle: "แบบฝึกจากจุดอ่อน" },
};

export default function Topbar({ courseId }: { courseId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { courses } = useCourses();
  const course = courses.find((c) => c.id === courseId);
  const sections = getSections(courseId);
  const sectionId = searchParams.get("sec") ?? sections[0]?.id ?? "";

  const key = useMemo(() => {
    const rest = pathname.replace(`/courses/${courseId}`, "");
    const found = Object.keys(TITLES).find((k) => (k === "" ? rest === "" : rest.startsWith(k)));
    return found ?? "";
  }, [pathname, courseId]);

  const meta = useMemo(() => {
    const students = sectionId ? getSectionStudents(courseId, sectionId) : [];
    const lessons = getLessons(courseId);
    const avg = students.length ? getGlobalClassAverage(courseId, students) : null;
    const struggling = students.length ? getStrugglingCount(students, courseId) : 0;
    const pacing = getCurriculumPacing(lessons, CURRENT_WEEK, SEMESTER_WEEKS);
    return { avg, struggling, total: students.length, pacing };
  }, [courseId, sectionId]);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#e6e8ee] bg-[#f3f5f8]/95 py-5 backdrop-blur-sm max-[1180px]:static max-[1180px]:grid max-[1180px]:grid-cols-1 max-[720px]:gap-3 max-[720px]:py-4">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-extrabold tracking-[-.02em] text-[#1c2030] max-[390px]:text-[19px]">{TITLES[key]?.title ?? ""}</h1>
        <p className="mt-0.5 text-[13px] text-[#4b5563]">{TITLES[key]?.subtitle ?? ""}</p>
      </div>
      {course && (
        <div className="grid w-full grid-cols-2 gap-2 sm:w-[330px]">
          <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[#e6e8ee] bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(16,24,40,.035)]">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="whitespace-nowrap text-[11px] text-[#7a8496]">ค่าเฉลี่ยห้อง</span>
              <span className={`font-display text-lg font-extrabold tracking-[-.02em] ${meta.avg !== null && meta.avg >= 80 ? "text-green-600" : meta.avg !== null && meta.avg >= 60 ? "text-amber-700" : "text-red-600"}`}>
                {meta.avg === null ? "—" : `${meta.avg}%`}
              </span>
            </div>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-green-100 text-green-600"><i className="fa-solid fa-chart-line" /></div>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[#e6e8ee] bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(16,24,40,.035)]">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="whitespace-nowrap text-[11px] text-[#7a8496]">ต้องช่วยก่อน</span>
              <span className="font-display text-lg font-extrabold tracking-[-.02em] text-amber-700">{meta.struggling} / {meta.total}</span>
            </div>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-amber-100 text-amber-700"><i className="fa-solid fa-user-minus" /></div>
          </div>
        </div>
      )}
    </header>
  );
}
