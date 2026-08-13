import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function CourseLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { courseId: string };
}) {
  const { courseId } = params;
  return (
    <div className="flex min-h-screen bg-[#f3f5f8] max-[1180px]:block">
      <Sidebar courseId={courseId} />
      <div className="flex min-w-0 flex-1 flex-col px-3 pb-6 sm:px-4 lg:px-6 lg:pb-8">
        <Topbar courseId={courseId} />
        <div className="min-w-0 flex-1 overflow-y-auto lg:pr-1">{children}</div>
      </div>
    </div>
  );
}
