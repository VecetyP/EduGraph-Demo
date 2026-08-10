# EduGraph — Teacher Knowledge-Graph Dashboard

เครื่องมือช่วยสอนสำหรับครู: สรุปหลักสูตรเป็นกราฟความรู้ คำนวณเส้นทางการเรียนที่ควรทำก่อน-หลัง ติดตามความคืบหน้านักเรียนรายคน และสร้างแบบฝึกหัดวินิจฉัยรายบุคคล

## Stack

- **Next.js 14 (App Router)** + **TypeScript** (strict)
- **Tailwind CSS** — dark glassmorphism theme เดิม
- Demo data 100% (ไม่ต้องใช้ database) — รายวิชาที่ครูสร้างไว้เก็บใน `localStorage`

## วิธีรัน

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # typecheck + production build
```

## โครงสร้าง

```
src/
├── app/
│   ├── page.tsx                        # redirect → /courses
│   ├── courses/                        # รายวิชา + หน้าสร้างรายวิชา (OCR flow)
│   └── courses/[courseId]/             # Dashboard, Map, Calendar, Students, Assignments,
│                                       # Gradebook, Reports, Practice
├── components/
│   ├── layout/      Sidebar, Topbar (course switcher + metrics)
│   ├── ui/          Card, StatCard, ProgressBar, MasteryBadge
│   ├── graph/       KnowledgeGraph (SVG DAG + glow, route highlight), Legend
│   └── <feature>/   dashboard, map, calendar, students, assignments,
│                    gradebook, reports, practice, courses
├── lib/
│   ├── data/        demo: courses, sections, lessons, assignments, students
│   ├── analytics/   mastery (80/60 cutoffs), pacing, struggling, priority
│   ├── graph/       topological order, downstream, learning route
│   ├── llm/         mock LLM: สรุปความเข้าใจรายคน + generate แบบฝึกหัด
│   ├── ocr/         mock OCR: PDF → {เนื้อหา, ชั่วโมง, เนื้อหาย่อย, การวัดผล}
│   ├── store/       CourseProvider + register lessons ที่สร้างใหม่
│   └── types.ts
```

## ฟีเจอร์หลัก

- **สร้างรายวิชา** → ชื่อ/รหัส + Upload Syllabus PDF → OCR (mock) → preview โครงสร้าง → สร้าง
- **Class Dashboard** — ความคืบหน้าวิชา, ระดับความคืบหน้า, จำนวนเด็กมีปัญหา, Relative Progress vs Syllabus, Class Map
- **Class Map** — ความคืบหน้าเฉลี่ย, Route การเรียน (prereq-based), รายชื่อเด็กติดขัดต่อหัวข้อ, ความคืบหน้าการสอน/งาน
- **Student Profile** — ความคืบหน้ารายคน + LLM summary (mock) จากเกรด + self-report + Focus Queue priority
- **Assignments** — ตามเนื้อหาที่สอน, เนื้อหาย่อย, Topic Weight, Class Average
- **Gradebook Grid** · **Report** · **ปฏิทินการเรียน** · **Generate แบบฝึกหัดรายบุคคล**

## Priority Algorithm (Focus Queue)

```
priority = 0.4×severity(ความรุนแรงคะแนนต่ำ) + 0.3×blocked(หัวข้อปลายทางถูกปิด)
         + 0.2×regression(คะแนนถดถอย) + 0.1×timeliness(ใกล้ส่งงาน/สอบ)
```

## ชี้เป้าส่วนที่ต้องต่อของจริง (จาก mock → production)

| ส่วน | ค่าเริ่มต้น | ต่อ Production |
|---|---|---|
| OCR | `lib/ocr/mock.ts` | pdf.js + Tesseract/Cloud Vision API |
| LLM | `lib/llm/mock.ts` | route handler `app/api/*` เรียก OpenAI/Claude |
| Data | static demo + localStorage | Postgres + Prisma + auth |
| Graph UI | SVG component `components/graph` | @xyflow/react (ลาก/zoom) |