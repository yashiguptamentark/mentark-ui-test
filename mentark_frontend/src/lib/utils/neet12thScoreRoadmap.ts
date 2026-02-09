/**
 * NEET 12TH SCORE ROADMAP
 *
 * Creates a simple timeline-based score+rank improvement target for stimulation.
 */

import { FinalSignals } from "../types/signals";
import { Class12thSignalBands } from "./neet12thSignalEngine";
import { TimeOptimization } from "./neet12thTimeManagement";
import { NEET12thSubjectImprovementPlan } from "./neet12thSubjectImprovementPlan";

export interface NEET12thScoreRoadmap {
  currentState: {
    score: number;
    rank: string;
  };
  targetState: {
    score: number;
    rank: string;
  };
  timeline: {
    totalMonths: number;
  };
  successProbability: number;
  keyMilestones: string[];
}

function scoreToRank(score: number): string {
  if (score >= 700) return "1-100";
  if (score >= 680) return "100-1,000";
  if (score >= 650) return "1,000-5,000";
  if (score >= 620) return "5,000-10,000";
  if (score >= 590) return "10,000-25,000";
  if (score >= 560) return "25,000-50,000";
  if (score >= 530) return "50,000-1,00,000";
  if (score >= 500) return "1,00,000-2,00,000";
  if (score >= 470) return "2,00,000-3,00,000";
  if (score >= 440) return "3,00,000-5,00,000";
  return "5,00,000+";
}

export function generateNEET12thScoreRoadmap(
  finalSignals: FinalSignals,
  timeOpt: TimeOptimization,
  subjectPlan: NEET12thSubjectImprovementPlan
): NEET12thScoreRoadmap {
  const s = finalSignals.signalBands as any as Class12thSignalBands;

  const totalMonths = timeOpt.remainingMonths ?? 6;
  const currentScore = Math.max(0, Math.min(720, Math.round(s.currentMockAverage ?? 420)));

  // Target: depends on timeEfficiency + foundationStrength.
  const eff = s.timeEfficiency ?? 50;
  const foundation = s.foundationStrength ?? 50;
  const baseMonthly = eff >= 70 ? 22 : eff >= 55 ? 18 : 14;
  const foundationBonus = foundation >= 70 ? 4 : foundation <= 45 ? -2 : 0;
  const monthlyGain = Math.max(10, Math.min(26, baseMonthly + foundationBonus));

  const targetScore = Math.max(currentScore, Math.min(720, currentScore + monthlyGain * totalMonths));

  const scoreGap = targetScore - currentScore;
  const requiredMonthly = scoreGap / Math.max(1, totalMonths);

  let successProbability = 70;
  if (requiredMonthly > 25) successProbability = 45;
  else if (requiredMonthly > 20) successProbability = 60;
  else if (requiredMonthly < 15) successProbability = 85;

  // Adjust for revision + stress
  if ((s.revisionFrequency ?? 50) < 45) successProbability -= 8;
  if ((s.stressManagement ?? 50) < 45) successProbability -= 6;
  if ((s.firstAttemptConfidence ?? 50) > 70) successProbability += 6;
  successProbability = Math.max(30, Math.min(90, Math.round(successProbability)));

  const keyMilestones: string[] = [
    `Fix quick wins first: ${subjectPlan.quickWins.slice(0, 2).map((q) => q.chapter).join(", ") || "2 easy high-yield chapters"}`,
    "1 mock every week + full error notebook",
    "NCERT Biology daily active recall (non-negotiable)",
    `Raise ${subjectPlan.overallAssessment.weakestSubject} baseline by consistent practice blocks`,
  ];

  return {
    currentState: { score: currentScore, rank: scoreToRank(currentScore) },
    targetState: { score: Math.round(targetScore), rank: scoreToRank(targetScore) },
    timeline: { totalMonths },
    successProbability,
    keyMilestones,
  };
}



