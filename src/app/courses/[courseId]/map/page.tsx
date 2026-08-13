import MapView from "@/components/map/MapView";

export default function ClassMapPage({ params }: { params: { courseId: string } }) {
  return <MapView courseId={params.courseId} />;
}