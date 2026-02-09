/**
 * Engineering Slide Templates Index
 * 
 * Exports all reusable slide templates for engineering path stimulation
 */

// Core slides (adapted from B.Pharma)
export { realityCheckSlideTemplate, type RealityCheckSlideContext } from './reality-check';
export { whyFitsSlideTemplate, type WhyFitsSlideContext } from './why-fits';
export { whatLearnSlideTemplate, type WhatLearnSlideContext } from './what-learn';
export { financialRealitySlideTemplate, type FinancialRealitySlideContext } from './financial-reality';
export { careerProgressionSlideTemplate, type CareerProgressionSlideContext } from './career-progression';
export { howBetterSlideTemplate, type HowBetterSlideContext } from './how-better';
export { challengesTradeoffsSlideTemplate, type ChallengesTradeoffsSlideContext } from './challenges-tradeoffs';
export { nextStepsSlideTemplate, type NextStepsSlideContext } from './next-steps';
export { comparisonSlideTemplate, type ComparisonSlideContext } from './comparison';

// Engineering-specific slides
export { techStackSlideTemplate, type TechStackSlideContext } from './tech-stack';
export { projectPortfolioSlideTemplate, type ProjectPortfolioSlideContext } from './project-portfolio';
export { interviewPrepSlideTemplate, type InterviewPrepSlideContext } from './interview-prep';
export { mastersVsJobSlideTemplate, type MastersVsJobSlideContext } from './masters-vs-job';
export { startupVsFaangSlideTemplate, type StartupVsFaangSlideContext } from './startup-vs-faang';
export { specializationSlideTemplate, type SpecializationSlideContext } from './specialization';

export type SlideType = 
  // Core slides
  | 'reality_check'
  | 'why_fits'
  | 'what_learn'
  | 'financial_reality'
  | 'career_progression'
  | 'how_better'
  | 'challenges_tradeoffs'
  | 'next_steps'
  | 'comparison'
  // Engineering-specific
  | 'tech_stack'
  | 'project_portfolio'
  | 'interview_prep'
  | 'masters_vs_job'
  | 'startup_vs_faang'
  | 'specialization';

export type SlideTemplate = any; // TODO: Fix complex union type

