'use server';

import { JEEPossibilityOutput, Jee12thPossibilityInsights } from "@/lib/possibility/jee/types";
import { generateJee12thPossibilityInsights } from "@/lib/utils/jee12thPossibilityAILanguageLayer";

/**
 * Server Action to generate AI insights for JEE 12th Possibility
 * run on server to securely access API keys
 */
export async function getJee12thPossibilityInsightsAction(
    data: JEEPossibilityOutput,
    studentName: string | null
): Promise<Jee12thPossibilityInsights> {
    return generateJee12thPossibilityInsights(data, studentName);
}
