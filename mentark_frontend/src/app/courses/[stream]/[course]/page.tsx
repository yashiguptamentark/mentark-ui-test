import { CourseHubClient } from "./CourseHubClient";

export default async function Page({ params }: { params: Promise<{ stream: string, course: string }> }) {
    const { stream, course } = await params;
    return <CourseHubClient stream={stream} course={course} />;
}
