import PracticeView from "@/components/practice/PracticeView";

export default function PracticePage({
  params,
  searchParams,
}: {
  params: { courseId: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const student = typeof searchParams.student === "string" ? searchParams.student : undefined;
  const sec = typeof searchParams.sec === "string" ? searchParams.sec : undefined;
  return <PracticeView courseId={params.courseId} presetStudentId={student} sectionId={sec} />;
}
