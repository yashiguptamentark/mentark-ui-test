/**
 * NEET 12TH PSYCHOLOGY ANALYZER
 *
 * Lightweight, time-aware emotional profile for NEET Class 12 first-attempt students.
 * Focus: stress, confidence, clarity, motivation, and simple guardrails.
 */

import { FinalSignals } from "../types/signals";
import { Class12thSignalBands } from "./neet12thSignalEngine";

export interface NEET12thPsychologyProfile {
  emotionalState: {
    stressLevel: "low" | "moderate" | "high";
    confidenceLevel: "low" | "moderate" | "high";
    clarityLevel: "low" | "moderate" | "high";
    motivationLevel: "low" | "moderate" | "high";
  };
  riskFlags: string[];
  encouragementMessage: string;
}

function band(v: number, hi: number = 70, lo: number = 40): "low" | "moderate" | "high" {
  if (v >= hi) return "high";
  if (v <= lo) return "low";
  return "moderate";
}

export function analyzeNEET12thPsychology(finalSignals: FinalSignals): NEET12thPsychologyProfile {
  const s = finalSignals.signalBands as any as Class12thSignalBands;

  // We don't have direct "clarity" as a separate signal; use priorityClarity / timeRemainingAwareness as proxy.
  const stressLevel = band(100 - (s.stressManagement ?? 50)); // lower stressManagement -> higher stress
  const confidenceLevel = band(s.firstAttemptConfidence ?? 50);
  const clarityLevel = band(((s.priorityClarity ?? 50) + (s.timeRemainingAwareness ?? 50)) / 2);
  const motivationLevel = band(s.motivationLevel ?? 50);

  const riskFlags: string[] = [];
  if ((s.dualPreparationStress ?? 50) > 70) riskFlags.push("High board + NEET stress");
  if ((s.revisionFrequency ?? 50) < 40) riskFlags.push("Low revision frequency");
  if ((s.timeEfficiency ?? 50) < 45) riskFlags.push("Low time efficiency");
  if ((s.currentMockAverage ?? 400) < 450) riskFlags.push("Low mock baseline (needs structured rebuild)");

  const encouragementMessage =
    "You’re in the most important phase: converting effort into score. " +
    "If you keep your plan simple (NCERT + targeted practice + mock analysis) and protect daily consistency, " +
    "you can improve steadily even while boards are happening.";

  return {
    emotionalState: { stressLevel, confidenceLevel, clarityLevel, motivationLevel },
    riskFlags,
    encouragementMessage,
  };
}



