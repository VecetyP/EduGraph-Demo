import CalendarView from "@/components/calendar/CalendarView";

export default function CalendarPage({ params }: { params: { courseId: string } }) {
  return <CalendarView courseId={params.courseId} />;
}