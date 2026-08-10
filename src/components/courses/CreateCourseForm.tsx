"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { useCourses } from "@/lib/store/course-store";
import { parseSyllabusFile, parseSyllabusText, templateSyllabus, type SyllabusExtract } from "@/lib/ocr/mock";
import { cn } from "@/lib/utils";

const STEPS = ["ข้อมูลรายวิชา", "ดึงข้อมูลหลักสูตร", "ตรวจสอบผลลัพธ์"];

export default function CreateCourseForm() {
  const router = useRouter();
  const { addCourse } = useCourses();

  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [fileName, setFileName] = useState("");
  const [parsing, setParsing] = useState(false);
  const [extract, setExtract] = useState<SyllabusExtract | null>(null);
  const [error, setError] = useState("");
  const [color, setColor] = useState("hsl(263, 90%, 65%)");

  const handleFile = async (file: File) => {
    setFileName(file.name);
    setError("");
    setParsing(true);
    try {
      const result = await parseSyllabusFile(file);
      setExtract(result);
      setName(result.courseName);
      setCode(result.courseCode);
      setStep(1);
    } catch {
      setError("ยังดึงข้อมูลจากไฟล์ไม่ได้ — ลองใช้ตัวอย่างสาธิต");
    } finally {
      setParsing(false);
    }
  };

  const useTemplate = async () => {
    setParsing(true);
    setError("");
    const result = await parseSyllabusText("");
    setExtract(result);
    setName(result.courseName);
    setCode(result.courseCode);
    setFileName("math-101-syllabus.pdf");
    setParsing(false);
    setStep(1);
  };

  const create = () => {
    if (!extract || !name.trim() || !code.trim()) return;
    const id = `${code.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${Date.now().toString(36)}`;
    const created = addCourse({
      id,
      name: name.trim(),
      code: code.trim(),
      instructor: "Teacher Roy",
      color,
      term: "Fall 2026",
      lessons: extract.lessons.map((l) => ({
        id: l.id,
        label: l.label,
        hours: l.hours,
        subtopics: l.subtopics,
        prereqs: l.prereqs,
        assessments: l.assessments,
        estimatedWeeks: l.estimatedWeeks,
      })),
    });
    router.push(`/courses/${created.id}`);
  };

  return (
    <main className="relative z-10 flex min-h-screen justify-center px-6 py-10">
      <div className="w-full max-w-3xl">
        <Link href="/courses" className="mb-4 inline-flex items-center gap-1.5 text-sm text-secondary hover:text-primary">
          <i className="fa-solid fa-arrow-left text-xs" /> กลับรายวิชา
        </Link>

        <Card>
          <CardHeader
            title="สร้างรายวิชาใหม่"
            subtitle="อัปโหลดไฟล์หลักสูตร PDF แล้วระบบสาธิตจะแยกหัวข้อ ชั่วโมง และการวัดผล"
          />

          {/* Stepper */}
          <div className="mb-6 flex items-center gap-2">
            {STEPS.map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
                    i === step ? "bg-[#eef0ff] text-[#4338ca]" : i < step ? "bg-[#dcfce7] text-[#15803d]" : "bg-white text-secondary"
                  )}
                >
                  <span>{i < step ? <i className="fa-solid fa-check" /> : i + 1}</span>
                  {label}
                </div>
                {i < STEPS.length - 1 && <span className="h-px w-4 bg-white/10" />}
              </div>
            ))}
          </div>

          {/* Step 0: basic info */}
          {step === 0 && (
            <div className="space-y-4">
              <label className="block form-group">
                <span className="form-label">ชื่อวิชา</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="เช่น Algebra & Calculus"
                  className="form-input"
                  style={{ width: "100%" }}
                />
              </label>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block form-group">
                  <span className="form-label">รหัสวิชา</span>
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="เช่น MATH-101"
                    className="form-input"
                    style={{ width: "100%" }}
                  />
                </label>
                <label className="block form-group">
                  <span className="form-label">ห้องเรียน / ช่วงชั้น (จะแบ่งทีหลังได้)</span>
                  <select className="form-input" style={{ width: "100%" }}>
                    <option>9-A · 9-B · 9-C</option>
                  </select>
                </label>
              </div>

              <div className="form-group">
                <span className="form-label">ไฟล์หลักสูตร PDF</span>
                <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors"
                  style={{ borderColor: "var(--border-color-hover)", background: "#fafbfe" }}>
                  <i className="fa-solid fa-file-pdf text-2xl" style={{ color: "var(--red-base)" }} />
                  <span className="text-sm" style={{ color: "var(--text-primary)" }}>คลิกเพื่อเลือกไฟล์ PDF</span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {fileName || "ระบบสาธิตจะดึง: เนื้อหา · ชั่วโมง · เนื้อหาย่อย · การวัดผล"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFile(f);
                    }}
                  />
                </label>
              </div>

              {error && <p className="text-sm" style={{ color: "var(--red-base)" }}>{error}</p>}
              {parsing && (
                <p className="flex items-center gap-2 text-sm" style={{ color: "var(--accent-color)" }}>
                  <i className="fa-solid fa-spinner animate-spin" /> กำลังดึงข้อมูลหลักสูตรจากไฟล์...
                </p>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={useTemplate}
                  disabled={parsing}
                  className="btn btn-outline"
                  style={{ padding: "8px 14px", fontSize: "0.8rem" }}
                >
                  <i className="fa-solid fa-wand-magic-sparkles mr-1.5" />
                  ใช้ตัวอย่างหลักสูตรสาธิต
                </button>
                <button
                  onClick={() => {
                    if (fileName) {
                      setStep(1);
                    } else setError("กรุณาเลือกไฟล์ PDF ก่อน หรือใช้ตัวอย่าง");
                  }}
                  disabled={parsing}
                  className="btn btn-glow"
                  style={{ padding: "9px 20px", fontSize: "0.85rem" }}
                >
                  วิเคราะห์ถัดไป →
                </button>
              </div>
            </div>
          )}

          {/* Step 1: extraction result preview */}
          {step >= 1 && extract && (
            <div className="space-y-5">
              <div className="flex items-start justify-between rounded-lg p-4" style={{ background: "#f6f7fb", border: "1px solid var(--border-color)" }}>
                <div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>ผลลัพธ์จากระบบดึงข้อมูลหลักสูตร</p>
                  <p className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>{extract.courseName}</p>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>{extract.courseCode}</p>
                </div>
                <span className="mastery-score-badge" style={{ background: "var(--green-soft)", color: "var(--green-base)" }}>
                  <i className="fa-solid fa-circle-check mr-1" />
                  ดึงข้อมูลสำเร็จ {extract.lessons.length} หัวข้อ
                </span>
              </div>

              <div className="space-y-2.5">
                {extract.lessons.map((l, i) => (
                  <div key={l.id} className="rounded-lg p-4" style={{ background: "#f6f7fb", border: "1px solid var(--border-color)" }}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="syllabus-seq">
                        {i + 1}
                      </span>
                      <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{l.label}</span>
                      <span className="mastery-score-badge" style={{ background: "var(--yellow-soft)", color: "var(--yellow-base)" }}>
                        {l.hours} ชม. · {l.estimatedWeeks} สัปดาห์
                      </span>
                      {l.prereqs.length > 0 && (
                        <span className="mastery-score-badge" style={{ background: "#f1f3f8", color: "var(--text-muted)" }}>
                          ต้องเรียน: {l.prereqs.join(", ")}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
                      <div>
                        <p className="mb-1" style={{ color: "var(--text-muted)" }}>เนื้อหาย่อย</p>
                        <div className="flex flex-wrap gap-1.5">
                          {l.subtopics.map((s) => (
                            <span key={s} className="rounded-md px-2 py-0.5" style={{ background: "#f1f3f8", color: "var(--text-muted)" }}>
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-1" style={{ color: "var(--text-muted)" }}>การวัดผล</p>
                        <div className="flex flex-wrap gap-1.5">
                          {l.assessments.map((a) => (
                            <span key={a.name + a.weight} className="rounded-md px-2 py-0.5" style={{ background: "var(--yellow-soft)", color: "var(--yellow-base)" }}>
                              {a.name} {Math.round(a.weight * 100)}%
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button onClick={() => setStep(0)} className="btn btn-outline" style={{ padding: "8px 14px", fontSize: "0.8rem" }}>
                  ‹ แก้ไขข้อมูล
                </button>
                <button onClick={create} className="btn btn-glow" style={{ padding: "10px 22px", fontSize: "0.85rem" }}>
                  <i className="fa-solid fa-check mr-1.5" />
                  สร้างรายวิชา
                </button>
              </div>
            </div>
          )}
        </Card>

        <div className="mt-6 form-group">
          <span className="form-label">สีของรายวิชา</span>
          <div className="mt-2 flex gap-2">
            {["hsl(263, 90%, 65%)", "hsl(190, 90%, 60%)", "hsl(150, 84%, 48%)", "hsl(38, 92%, 58%)", "hsl(350, 89%, 60%)"].map(
              (c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn("h-8 w-8 rounded-full transition-transform", color === c && "scale-110 ring-2 ring-white/40")}
                  style={{ background: c }}
                />
              )
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
