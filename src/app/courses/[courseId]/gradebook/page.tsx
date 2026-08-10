import GradebookView from "@/components/gradebook/GradebookView";

export default function GradebookPage({ params }: { params: { courseId: string } }) {
  return <GradebookView courseId={params.courseId} />;
}