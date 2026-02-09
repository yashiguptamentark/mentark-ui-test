import { CourseLeafClient } from "./CourseLeafClient";

export default async function Page({ params }: { params: Promise<{ stream: string, course: string, leaf: string }> }) {
    const { stream, course, leaf } = await params;
    return <CourseLeafClient stream={stream} course={course} leaf={leaf} />;
}
