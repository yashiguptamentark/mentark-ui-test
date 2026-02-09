
import AnalyticsClient from "./AnalyticsClient";

export default async function GenericAnalyticsPage({ params }: { params: Promise<{ courseId: string }> }) {
    const { courseId } = await params;

    return <AnalyticsClient courseId={courseId} />;
}
