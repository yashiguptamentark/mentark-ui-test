'use server';

import { JEEPossibilityOutput, JeeRepeaterPossibilityInsights } from "@/lib/possibility/jee/types";
import { generateJeeRepeaterPossibilityInsights } from "@/lib/utils/jeeRepeaterPossibilityAILanguageLayer";

/**
 * Server Action to generate AI insights for JEE Repeater Possibility
 * run on server to securely access API keys
 */
export async function getJeeRepeaterPossibilityInsightsAction(
    data: JEEPossibilityOutput,
    studentName: string | null
): Promise<JeeRepeaterPossibilityInsights> {
    return generateJeeRepeaterPossibilityInsights(data, studentName);
}
