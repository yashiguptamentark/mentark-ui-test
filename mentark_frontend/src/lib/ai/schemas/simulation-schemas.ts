/**
 * Zod Schemas for Simulation Slide Outputs
 */

import { z } from 'zod';

/**
 * Simulation Slide Schema
 */
export const SimulationSlideSchema = z.object({
  id: z.number(),
  type: z.enum([
    'reality_check',
    'why_fits',
    'what_learn',
    'financial_reality',
    'career_progression',
    'how_better',
    'challenges_tradeoffs',
    'next_steps',
    'masters_vs_job',
    'comparison',
  ]),
  title: z.string(),
  heading: z.string(),
  body: z.string().min(100),
  subheading: z.string().optional(),
  stats: z.array(z.object({
    label: z.string(),
    value: z.string(),
    icon: z.string(),
  })).optional(),
  callout: z.object({
    type: z.enum(['warning', 'info', 'success']),
    text: z.string(),
  }).optional(),
  model_used: z.enum(['gemini', 'gpt4o']),
  cost_usd: z.number().min(0),
});

export type SimulationSlide = z.infer<typeof SimulationSlideSchema>;

/**
 * Slide Body Schema (for validation of just the body content)
 */
export const SlideBodySchema = z.string().min(100).max(2000);
