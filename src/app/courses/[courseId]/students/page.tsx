import StudentsView from "@/components/students/StudentsView";

export default function StudentsPage({ params }: { params: { courseId: string } }) {
  return <StudentsView courseId={params.courseId} />;
}