
import ResultsClient from "./ResultsClient";

export default async function GenericResultsPage({ params }: { params: Promise<{ courseId: string }> }) {
    const { courseId } = await params;

    return <ResultsClient courseId={courseId} />;
}
