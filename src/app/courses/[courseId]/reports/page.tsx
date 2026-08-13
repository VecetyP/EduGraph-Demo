import ReportsView from "@/components/reports/ReportsView";

export default function ReportsPage({ params }: { params: { courseId: string } }) {
  return <ReportsView courseId={params.courseId} />;
}