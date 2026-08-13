import AssignmentsView from "@/components/assignments/AssignmentsView";

export default function AssignmentsPage({ params }: { params: { courseId: string } }) {
  return <AssignmentsView courseId={params.courseId} />;
}