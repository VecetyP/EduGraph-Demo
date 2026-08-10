import DashboardView from "@/components/dashboard/DashboardView";

export default function CourseDashboardPage({
  params,
  searchParams,
}: {
  params: { courseId: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const sec = typeof searchParams.sec === "string" ? searchParams.sec : undefined;
  return <DashboardView courseId={params.courseId} sectionId={sec} />;
}