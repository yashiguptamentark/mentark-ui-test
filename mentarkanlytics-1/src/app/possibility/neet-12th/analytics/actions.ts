'use server';

import { NEETPossibilityOutput, Neet12thPossibilityInsights } from "@/lib/possibility/neet/types";
import { generateNeet12thPossibilityInsights } from "@/lib/utils/neet12thPossibilityAILanguageLayer";

/**
 * Server Action to generate AI insights for NEET 12th Possibility
 * run on server to securely access API keys
 */
export async function getNeet12thPossibilityInsightsAction(
    data: NEETPossibilityOutput,
    studentName: string | null
): Promise<Neet12thPossibilityInsights> {
    return generateNeet12thPossibilityInsights(data, studentName);
}
