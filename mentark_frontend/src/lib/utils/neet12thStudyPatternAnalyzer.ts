/**
 * NEET 12TH STUDY PATTERN ANALYZER
 *
 * Converts time optimization into a daily/weekly study pattern plus daily question targets.
 */

import { FinalSignals } from "../types/signals";
import { calculateNEETSubjectScores } from "./subjectScoreCalculator";
import { NEET12thContext } from "./neet12thContextBuilder";
import { NEET12thPsychologyProfile } from "./neet12thPsychologyAnalyzer";
import { TimeOptimization } from "./neet12thTimeManagement";

export interface NEET12thStudyPattern {
  studySchedule: {
    totalHours: number;
    boardHours: number;
    neetHours: number;
    revisionHours: number;
    weeklyScheduleHint: string;
  };
  problemSolvingStrategy: {
    dailyTarget: number;
    boardJEESplit: {
      boardProblems: number;
      neetProblems: number;
    };
    focusRule: string;
  };
  efficiencyTips: string[];
}

export function generateNEET12thStudyPattern(
  finalSignals: FinalSignals,
  psychology: NEET12thPsychologyProfile,
  context: NEET12thContext,
  timeOpt: TimeOptimization
): NEET12thStudyPattern {
  const weekdayTotal = timeOpt.weeklySchedule?.weekdays
    ? timeOpt.weeklySchedule.weekdays.neetHours + timeOpt.weeklySchedule.weekdays.boardHours + timeOpt.weeklySchedule.weekdays.revisionHours
    : 4;
  const weekendTotal = timeOpt.weeklySchedule?.weekends
    ? timeOpt.weeklySchedule.weekends.neetHours + timeOpt.weeklySchedule.weekends.boardHours + timeOpt.weeklySchedule.weekends.revisionHours
    : 8;

  const totalHours = Math.max(4, Math.min(10, Math.round((weekdayTotal * 5 + weekendTotal * 2) / 7)));
  const neetHours = Math.max(1, Math.round((totalHours * context.boardNEETBalance.currentSplit.neetPercentage) / 100));
  const boardHours = Math.max(1, Math.round((totalHours * context.boardNEETBalance.currentSplit.boardPercentage) / 100));
  const revisionHours = Math.max(1, Math.round(totalHours * 0.2));

  // Daily question target heuristic: higher if confidence + time efficiency is high.
  const base = psychology.emotionalState.confidenceLevel === "high" ? 140 : psychology.emotionalState.confidenceLevel === "low" ? 80 : 110;
  const dailyTarget = Math.max(60, Math.min(180, base));

  const neetProblems = Math.round((dailyTarget * context.boardNEETBalance.currentSplit.neetPercentage) / 100);
  const boardProblems = dailyTarget - neetProblems;

  const subjectScores = calculateNEETSubjectScores(finalSignals);
  const weakest =
    subjectScores.Biology <= subjectScores.Chemistry && subjectScores.Biology <= subjectScores.Physics
      ? "Biology"
      : subjectScores.Chemistry <= subjectScores.Physics
        ? "Chemistry"
        : "Physics";

  const focusRule =
    `Daily rule: NCERT Bio (active recall) + 1 weak-subject block (${weakest}) + mock-analysis notes.`;

  const efficiencyTips = [
    ...timeOpt.efficiencyTips,
    "Do not over-plan. Track 3 numbers: hours done, questions done, mistakes fixed.",
    "After every mock: reattempt wrong questions after 48 hours.",
  ];

  const weeklyScheduleHint =
    `Weekdays: ${timeOpt.weeklySchedule?.weekdays.neetHours ?? 3}h NEET + ${timeOpt.weeklySchedule?.weekdays.boardHours ?? 1}h boards. ` +
    `Weekends: ${timeOpt.weeklySchedule?.weekends.neetHours ?? 6}h NEET + ${timeOpt.weeklySchedule?.weekends.boardHours ?? 2}h boards.`;

  return {
    studySchedule: { totalHours, boardHours, neetHours, revisionHours, weeklyScheduleHint },
    problemSolvingStrategy: { dailyTarget, boardJEESplit: { boardProblems, neetProblems }, focusRule },
    efficiencyTips,
  };
}



