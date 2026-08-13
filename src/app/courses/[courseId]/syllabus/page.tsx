import SyllabusView from "@/components/syllabus/SyllabusView";

export default function SyllabusPage({
  params,
  searchParams,
}: {
  params: { courseId: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const sec = typeof searchParams.sec === "string" ? searchParams.sec : undefined;
  return <SyllabusView courseId={params.courseId} sectionId={sec} />;
}
