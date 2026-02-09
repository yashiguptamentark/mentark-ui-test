import { CourseStreamClient } from "./CourseStreamClient";

export default async function Page({ params }: { params: Promise<{ stream: string }> }) {
    const { stream } = await params;
    return <CourseStreamClient stream={stream} />;
}
