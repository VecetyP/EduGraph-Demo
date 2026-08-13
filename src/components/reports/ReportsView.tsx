"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { getLessons } from "@/lib/data/lessons";
import { getSections } from "@/lib/data/courses";
import { getSectionStudents } from "@/lib/data/students";
import { getStudentCourseAverage, getTopicScore, getMastery } from "@/lib/analytics/mastery";
import { cn } from "@/lib/utils";

export default function ReportsView({ courseId }: { courseId: string }) {
  const sections = getSections(courseId);
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? "");
  const students = useMemo(
    () => (activeSectionId ? getSectionStudents(courseId, activeSectionId) : []),
    [courseId, activeSectionId]
  );
  const lessons = getLessons(courseId);

  const summary = useMemo(() => {
    const totals = students.map((s) => getStudentCourseAverage(s, courseId) ?? 0);
    const mean = totals.length ? Math.round(totals.reduce((a, b) => a + b, 0) / totals.length) : 0;
    return {
      total: totals.length,
      pass: totals.filter((t) => t >= 60).length,
      excel: totals.filter((t) => t >= 80).length,
      fail: totals.filter((t) => t < 60).length,
      mean,
      max: totals.length ? Math.max(...totals) : 0,
      min: totals.length ? Math.min(...totals) : 0,
    };
  }, [students, courseId]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="flex flex-wrap items-center gap-2">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSectionId(s.id)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              s.id === activeSectionId
                ? "bg-[#eef0ff] text-[#4338ca] border border-[#d8dbfb]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent hover:bg-[#eef0f5]"
            )}
          >
            Section {s.name}
          </button>
        ))}
        <span className="ml-auto text-xs text-[var(--text-muted)]">
          <i className="fa-solid fa-print mr-1" /> พิมพ์/PDF (เร็วๆ นี้)
        </span>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "นักเรียนทั้งหมด", value: summary.total, icon: "fa-users", cls: "text-[var(--accent-color)] bg-[var(--accent-soft)]" },
          { label: "ผ่านเกณฑ์ ≥60", value: summary.pass, icon: "fa-circle-check", cls: "text-[var(--green-base)] bg-[var(--green-soft)]" },
          { label: "ดีเด่น ≥80", value: summary.excel, icon: "fa-star", cls: "text-[var(--yellow-base)] bg-[var(--yellow-soft)]" },
          { label: "ต่ำกว่าเกณฑ์ <60", value: summary.fail, icon: "fa-triangle-exclamation", cls: "text-[var(--red-base)] bg-[var(--red-soft)]" },
        ].map((m) => (
          <div key={m.label} className="metric-mini-card" style={{ width: "auto", height: "auto", padding: "14px 16px" }}>
            <div className="metric-info">
              <span className="metric-label">{m.label}</span>
              <span className="metric-value">{m.value}</span>
            </div>
            <div className={cn("metric-icon", m.cls)}>
              <i className={`fa-solid ${m.icon}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Official report paper */}
      <Card style={{ overflow: "visible" }}>
        <div className="report-paper-container">
          <div className="report-paper">
            <div className="report-header">
              <div className="school-logo"><i className="fa-solid fa-graduation-cap" /></div>
              <div className="school-details">
                <h2>EduGraph Demo School</h2>
                <p>รายงานความก้าวหน้าทางวิชาการ · {activeSectionId.replace("alg-", "ห้อง ").replace("phy-", "ห้อง ") || "ห้องเรียน"}</p>
              </div>
            </div>

            <div className="report-title-section">
              <h1 className="report-main-title">
                รายงานผลการเรียนรายบุคคล<br />
                <span style={{ fontSize: "1rem", color: "#64748b" }}>ข้อมูลสาธิตสำหรับตรวจรูปแบบรายงาน</span>
              </h1>
              <div className="report-meta">
                <span>ค่าเฉลี่ยห้อง: <strong>{summary.mean}%</strong></span>
                <span>สูงสุด/ต่ำสุด: <strong>{summary.max}% / {summary.min}%</strong></span>
                <span>อัตราผ่าน: <strong>{Math.round((summary.pass / Math.max(summary.total, 1)) * 100)}%</strong></span>
              </div>
            </div>
            <div className="report-divider" />

            <div className="report-body">
              <h3>บทสรุปภาพรวม (Summary)</h3>
              <p>
                จากข้อมูลคะแนนทั้งหมดในเทอมนี้ ห้องเรียนมีนักเรียน {summary.total} คน โดยผ่านเกณฑ์ (60% ขึ้นไป)
                จำนวน {summary.pass} คน คิดเป็น {Math.round((summary.pass / Math.max(summary.total, 1)) * 100)}% ของห้อง
                มีนักเรียนที่ยังต้องได้รับการช่วยเหลือเพิ่มเติม {summary.fail} คน — ระบบเสนอกิจกรรมซ่อมเสริม
                ตั้งแต่หัวข้อที่ <b>ระบบวินิจฉัยว่ามี prereq ล้มเหลวสูงสุด</b> เพื่อปิดรอยรั่วของเส้นทางความรู้ก่อนสอบกลางภาค
              </p>

              <h3>ตารางสรุปคะแนนรายบุคคล (Per-Student Scores)</h3>
              <div className="report-table-scroll" role="region" aria-label="ตารางสรุปคะแนนรายบุคคล" tabIndex={0}>
                <table className="report-table">
                  <thead>
                  <tr>
                    <th>#</th>
                    <th>นักเรียน</th>
                    <th>คะแนนรวม</th>
                    <th>สถานะ</th>
                    {lessons.map((l) => (
                      <th key={l.id} style={{ textAlign: "center" }} title={l.label}>{l.tag}</th>
                    ))}
                  </tr>
                  </thead>
                  <tbody>
                  {students.map((s, i) => {
                    const avg = getStudentCourseAverage(s, courseId) ?? 0;
                    const cls = avg >= 80 ? "green" : avg >= 60 ? "yellow" : "red";
                    const tag =
                      avg >= 80 ? "ดีเด่น" : avg >= 60 ? "ผ่านเกณฑ์" : "ต้องช่วยเหลือ";
                    return (
                      <tr key={s.id}>
                        <td>{i + 1}</td>
                        <td>
                          <a href={`/courses/${courseId}/students/${s.id}`} className="report-student-link">
                            <strong style={{ color: "#334155" }}>{s.name}</strong>
                          </a>
                        </td>
                        <td className={`report-score-indicator ${cls}`}>{avg}%</td>
                        <td><span className={`status-tag ${cls}`}>{tag}</span></td>
                        {lessons.map((l) => {
                          const score = getTopicScore(s, courseId, l.id);
                          const level = getMastery(score, l.taught);
                          return (
                            <td key={`${s.id}-${l.id}`} style={{ textAlign: "center", fontWeight: 700 }} className={`report-score-indicator ${level}`}>
                              {score ?? "·"}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                  </tbody>
                </table>
              </div>

              <h3>ข้อเสนอแนะ (Recommendations)</h3>
              <p>
                1) จัด <b>คลินิกซ่อมเสริมรายหัวข้อ</b> 10 นาทีก่อนเรียนสำหรับหัวข้อ prereq ที่มีอัตราไม่ผ่านสูงสุด
                (ดูได้จากหน้าแผนที่ความรู้) 2) ใช้ <b>แบบฝึกหัดวินิจฉัยรายบุคคล</b> จากหน้าสร้างแบบฝึก เพื่อให้ครูเห็น
                รอยรั่วจุดเดิมซ้ำ 3) ติดตามนักเรียนใน <b>Focus Queue</b> อันดับ 1-3 สัปดาห์ละครั้ง
                หลังจากการแทรกแซง ให้ประเมินซ้ำภายใน 2 สัปดาห์เพื่อดูทิศทางคะแนน
              </p>
            </div>

            <div className="report-footer" style={{ marginTop: "auto", paddingTop: 24 }}>
              <div className="sig-wrapper" style={{ display: "flex", gap: 60 }}>
                <div className="sig-space">
                  <div className="signature-line" style={{ borderTop: "1px solid #94a3b8", width: 180, marginBottom: 6 }} />
                  <p style={{ fontSize: "0.78rem", color: "#64748b" }}>ลงชื่อครูผู้สอน / Teacher Signature</p>
                </div>
                <div className="sig-space">
                  <div className="signature-line" style={{ borderTop: "1px solid #94a3b8", width: 180, marginBottom: 6 }} />
                  <p style={{ fontSize: "0.78rem", color: "#64748b" }}>วันที่รายงาน / Date</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
