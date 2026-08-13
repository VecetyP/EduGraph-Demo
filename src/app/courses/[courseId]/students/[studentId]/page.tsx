import StudentProfile from "@/components/students/StudentProfile";

export default function StudentPage({
  params,
}: {
  params: { courseId: string; studentId: string };
}) {
  return <StudentProfile courseId={params.courseId} studentId={params.studentId} />;
}