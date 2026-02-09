/**
 * NEET 12TH CONTEXT BUILDER
 *
 * Converts signals + time optimization into a simple context object used for stimulation prompts.
 */

import { FinalSignals } from "../types/signals";
import { Class12thSignalBands } from "./neet12thSignalEngine";
import { TimeOptimization } from "./neet12thTimeManagement";

export interface NEET12thContext {
  timeConstraints: {
    monthsUntilBoard: number;
    monthsUntilNEET: number;
    urgency: "low" | "moderate" | "high";
  };
  boardNEETBalance: {
    currentSplit: {
      neetPercentage: number;
      boardPercentage: number;
      balance: "board_heavy" | "balanced" | "neet_heavy";
    };
  };
  guidance: {
    focusMessage: string;
    nonNegotiables: string[];
  };
}

export function buildNEET12thContext(finalSignals: FinalSignals, timeOpt: TimeOptimization): NEET12thContext {
  const s = finalSignals.signalBands as any as Class12thSignalBands;

  const monthsUntilNEET = timeOpt.remainingMonths ?? 6;
  // Heuristic: boards typically occur before NEET; assume boards are closer (2-3 months).
  const monthsUntilBoard = Math.max(1, Math.min(3, Math.round(monthsUntilNEET / 2)));

  const urgency: NEET12thContext["timeConstraints"]["urgency"] =
    monthsUntilNEET <= 3 ? "high" : monthsUntilNEET <= 6 ? "moderate" : "low";

  const neetPercentage = timeOpt.boardNEETSplit?.neetPercentage ?? 70;
  const boardPercentage = timeOpt.boardNEETSplit?.boardPercentage ?? 30;
  const balance =
    neetPercentage >= 80 ? "neet_heavy" : neetPercentage <= 55 ? "board_heavy" : "balanced";

  const focusMessage =
    balance === "neet_heavy"
      ? "You’re NEET-focused. Keep boards stable using overlap chapters and short daily board blocks."
      : balance === "board_heavy"
        ? "You’re board-heavy. Keep NEET alive daily with NCERT Bio + a small Physics/Chem set."
        : "Keep a balanced split: boards for safety, NEET for rank improvement.";

  const nonNegotiables: string[] = [
    "Daily NCERT Biology revision (active recall)",
    "Weekly mock + deep analysis (errors → notebook → reattempt)",
    "Fixed revision block (minimum 20% time)",
  ];

  if ((s.revisionFrequency ?? 50) < 50) nonNegotiables.push("Add a daily revision routine (30–45 min)");
  if ((s.timeEfficiency ?? 50) < 55) nonNegotiables.push("Eliminate distractions during core study blocks");

  return {
    timeConstraints: { monthsUntilBoard, monthsUntilNEET, urgency },
    boardNEETBalance: {
      currentSplit: { neetPercentage, boardPercentage, balance },
    },
    guidance: { focusMessage, nonNegotiables },
  };
}



