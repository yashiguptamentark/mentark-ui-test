/**
 * Slide Templates Index
 * 
 * Exports all reusable slide templates for B.Sc path stimulation
 */

export { realityCheckSlideTemplate, type RealityCheckSlideContext } from './reality-check';
export { whyFitsSlideTemplate, type WhyFitsSlideContext } from './why-fits';
export { whatLearnSlideTemplate, type WhatLearnSlideContext } from './what-learn';
export { financialRealitySlideTemplate, type FinancialRealitySlideContext } from './financial-reality';
export { careerProgressionSlideTemplate, type CareerProgressionSlideContext } from './career-progression';
export { howBetterSlideTemplate, type HowBetterSlideContext } from './how-better';
export { challengesTradeoffsSlideTemplate, type ChallengesTradeoffsSlideContext } from './challenges-tradeoffs';
export { nextStepsSlideTemplate, type NextStepsSlideContext } from './next-steps';
export { mastersVsJobSlideTemplate, type MastersVsJobSlideContext } from './masters-vs-job';
export { comparisonSlideTemplate, type ComparisonSlideContext } from './comparison';

export type SlideType = 
  | 'reality_check'
  | 'why_fits'
  | 'what_learn'
  | 'financial_reality'
  | 'career_progression'
  | 'how_better'
  | 'challenges_tradeoffs'
  | 'next_steps'
  | 'masters_vs_job'
  | 'comparison';

export type SlideTemplate = any; // TODO: Fix complex union type

