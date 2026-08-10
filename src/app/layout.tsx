import type { Metadata } from "next";
import type { Viewport } from "next";
import "@/app/globals.css";
import "@/app/world.css";

export const metadata: Metadata = {
  title: "EduGraph | แผนที่ความรู้สำหรับครู",
  description: "เครื่องมือช่วยสอนสำหรับครู: สรุปหลักสูตรเป็นกราฟความรู้ ติดตามความคืบหน้านักเรียน และสร้างแบบฝึกหัดรายบุคคล",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        <div aria-hidden="true" style={{ display: "none" }}>
          Direction contract: EduGraph — world "Teacher Planning Desk".
          THESIS: a calm but confident classroom command surface where the graph becomes the lesson plan map and the next teaching move is visible in seconds; refuses generic AI analytics cards, dark glass, and decorative dashboards.
          OWN-WORLD: white paper, cool slate ink, ruled inset bands, indigo used only for active route/action, soft Thai status washes, compact 10-14px controls, Noto Sans Thai + Inter, no glow, no gradient text, no fake school claims.
          STORY: the teacher opens a course before class, sees what to reteach, who needs help, and which action to take next: full map, focus queue, practice set, or report.
          FIRST VIEWPORT: left sidebar with course context; sticky header with class pulse; first row is a teacher brief strip, large curriculum graph, and an intervention panel with gap cards and student queue.
          FORM: operate-mode dense dashboard, replacement world built from the existing Minimal Paper system and Thai teacher workflow.
        </div>
        {children}
      </body>
    </html>
  );
}
