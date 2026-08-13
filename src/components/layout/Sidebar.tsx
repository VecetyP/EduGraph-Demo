"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCourses } from "@/lib/store/course-store";
import { getSections, getCourse } from "@/lib/data/courses";

const BASE_ITEMS = [
  { href: "", label: "ภาพรวมห้องเรียน" },
  { href: "/syllabus", label: "หลักสูตรและหัวข้อ" },
  { href: "/map", label: "แผนที่ความรู้" },
  { href: "/calendar", label: "ปฏิทินการสอน" },
  { href: "/students", label: "นักเรียนรายคน" },
  { href: "/assignments", label: "งานและคะแนน" },
  { href: "/gradebook", label: "ตารางคะแนน" },
  { href: "/reports", label: "รายงานวิชาการ" },
  { href: "/practice", label: "สร้างแบบฝึก" },
];

const NAV_ICONS: Record<string, string> = {
  "": "fa-chart-pie",
  "/syllabus": "fa-book",
  "/map": "fa-diagram-project",
  "/calendar": "fa-calendar-days",
  "/students": "fa-users",
  "/assignments": "fa-file-signature",
  "/gradebook": "fa-table",
  "/reports": "fa-file-invoice",
  "/practice": "fa-wand-magic-sparkles",
};

export default function Sidebar({ courseId }: { courseId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { courses } = useCourses();
  const course = courses.find((c) => c.id === courseId);
  const sections = getSections(courseId);
  const activeSectionId = searchParams.get("sec") ?? sections[0]?.id ?? "";

  const isActive = (href: string) =>
    href === "" ? pathname === `/courses/${courseId}` : pathname.startsWith(`/courses/${courseId}${href}`);

  return (
    <aside className="flex w-[276px] shrink-0 flex-col gap-2.5 border-r border-[#e6e8ee] bg-white px-3.5 py-4.5 max-[1180px]:w-full max-[1180px]:border-r-0 max-[1180px]:border-b max-[720px]:grid max-[720px]:grid-cols-[1fr_auto] max-[720px]:gap-2 max-[720px]:px-3.5 max-[720px]:py-2.5">
      <Link href="/courses" className="flex items-center gap-2.5 px-2 py-1 no-underline max-[720px]:px-0">
        <div className="grid h-9 w-9 place-items-center rounded-[9px] bg-[#1f2a44] text-base text-white max-[390px]:h-8 max-[390px]:w-8">
          <i className="fa-solid fa-graduation-cap" />
        </div>
        <div>
          <h2 className="font-display text-base font-extrabold tracking-[-.01em] text-[#1c2030]">EduGraph</h2>
          <p className="text-[11.5px] text-[#7a8496] max-[390px]:hidden">Knowledge Graph Lab</p>
        </div>
      </Link>

      <div className="mx-1.5 mb-2 rounded-xl border border-[#dde1ea] bg-[#f8f9fc] p-3 max-[720px]:hidden">
        <span className="block text-[11.5px] text-[#7a8496]">กำลังสอน</span>
        <strong className="mt-0.5 block font-display text-sm leading-snug text-[#1c2030]">{course?.name ?? getCourse(courseId)?.name ?? "Demo Course"}</strong>
        <small className="block text-[11.5px] text-[#7a8496]">{sections.length} ห้องเรียน · ข้อมูลสาธิต</small>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 max-[1180px]:grid max-[1180px]:grid-cols-3 max-[720px]:col-span-2 max-[720px]:flex max-[720px]:flex-row max-[720px]:overflow-x-auto max-[720px]:pb-0.5">
        {BASE_ITEMS.map((item) => (
          <Link
            key={item.href || "dashboard"}
            href={`/courses/${courseId}${item.href}`}
            className={`flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#4b5563] no-underline transition-colors hover:bg-[#f1f3f8] hover:text-[#1c2030] max-[720px]:w-auto max-[720px]:shrink-0 max-[720px]:px-3 max-[720px]:py-1.5 max-[720px]:text-xs ${isActive(item.href) ? "bg-[#eef2ff] font-semibold text-[#4057c8] ring-1 ring-inset ring-[#d8defb]" : ""}`}
          >
            <i className={`fa-solid ${NAV_ICONS[item.href]}`} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-2 border-t border-[#e6e8ee] px-2 pb-1 pt-2.5 max-[720px]:flex-row max-[720px]:border-0 max-[720px]:p-0">
        <div className="pb-2 max-[720px]:p-0">
          <label htmlFor="class-select" className="mb-1 block text-xs font-semibold text-[#3b4252] max-[720px]:hidden">
            <i className="fa-solid fa-school" /> รายวิชา
          </label>
          <select id="class-select" className="w-full rounded-lg border border-[#e6e8ee] bg-white px-3 py-2 text-[13px] font-semibold text-[#1c2030] max-[720px]:w-[110px] max-[720px]:py-1.5 max-[720px]:text-[11px]" value={courseId} onChange={(e) => (window.location.href = `/courses/${e.target.value}`)}>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.code})
              </option>
            ))}
          </select>
        </div>
        <div className="pb-2 max-[720px]:p-0">
          <label htmlFor="section-select" className="mb-1 block text-xs font-semibold text-[#3b4252] max-[720px]:hidden">
            <i className="fa-solid fa-layer-group" /> ห้องเรียน
          </label>
          <select
            id="section-select"
            className="w-full rounded-lg border border-[#e6e8ee] bg-white px-3 py-2 text-[13px] font-semibold text-[#1c2030] max-[720px]:w-[98px] max-[720px]:py-1.5 max-[720px]:text-[11px]"
            value={activeSectionId}
            onChange={(e) => (window.location.href = `${pathname}?sec=${e.target.value}`)}
          >
            {sections.map((s) => (
              <option key={s.id} value={s.id}>
                ห้อง {s.name}
              </option>
            ))}
            {sections.length === 0 && <option value="">—</option>}
          </select>
        </div>
        <div className="flex items-center gap-2.5 p-1 max-[720px]:hidden">
          <div className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#eef2ff] text-xs font-bold text-[#4057c8]">TR</div>
          <div className="min-w-0">
            <span className="block truncate text-[13px] font-semibold text-[#1c2030]">ครูผู้สอน</span>
            <span className="text-[11.5px] text-[#7a8496]">มัธยมศึกษา · Demo</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
