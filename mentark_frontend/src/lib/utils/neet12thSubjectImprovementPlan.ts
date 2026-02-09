/**
 * NEET 12TH SUBJECT IMPROVEMENT PLAN
 *
 * Picks weakest/strongest subjects and selects quick wins + top priority chapters.
 */

import { FinalSignals } from "../types/signals";
import { ChapterAnalysis, getQuickWinChapters12th, getTopPriorityChapters12th } from "./neet12thChapterAnalysis";
import { calculateNEETSubjectScores } from "./subjectScoreCalculator";

export interface NEET12thSubjectImprovementPlan {
  overallAssessment: {
    weakestSubject: "Biology" | "Chemistry" | "Physics";
    strongestSubject: "Biology" | "Chemistry" | "Physics";
  };
  quickWins: Array<{
    chapter: string;
    subject: "Biology" | "Chemistry" | "Physics";
    scoreImpact: number;
    timeRequired: string;
  }>;
  priorityChapters: Array<{
    chapter: string;
    subject: "Biology" | "Chemistry" | "Physics";
    priority: "critical" | "high" | "medium" | "low";
    strategy: string;
    scoreImpact: number;
    timeRequired: string;
  }>;
}

export function generateNEET12thSubjectImprovementPlan(
  finalSignals: FinalSignals,
  chapters: ChapterAnalysis[]
): NEET12thSubjectImprovementPlan {
  const subjectScores = calculateNEETSubjectScores(finalSignals);

  const order = (["Biology", "Chemistry", "Physics"] as const).slice().sort((a, b) => subjectScores[a] - subjectScores[b]);
  const weakestSubject = order[0];
  const strongestSubject = order[2];

  const quickWins = getQuickWinChapters12th(chapters)
    .slice(0, 6)
    .map((c) => ({
      chapter: c.chapter,
      subject: c.subject,
      scoreImpact: c.scoreImpact,
      timeRequired: c.timeRequired,
    }));

  const priorityChapters = getTopPriorityChapters12th(chapters, 12).map((c) => ({
    chapter: c.chapter,
    subject: c.subject,
    priority: c.priority,
    strategy: c.strategy,
    scoreImpact: c.scoreImpact,
    timeRequired: c.timeRequired,
  }));

  return {
    overallAssessment: { weakestSubject, strongestSubject },
    quickWins,
    priorityChapters,
  };
}



