/**
 * Zod Schemas for Analytics Outputs
 * Universal schemas for all analytics descriptions
 */

import { z } from 'zod';

/**
 * Universal Analytics Output Schema (5-section format)
 */
export const AnalyticsOutputSchema = z.object({
  what_this_means: z.array(z.string()).min(3).max(5),
  who_typically_shows_this: z.array(z.string()).min(2).max(4),
  what_it_typically_indicates: z.array(z.string()).min(2).max(4),
  what_to_be_mindful_of: z.array(z.string()).min(2).max(4),
  how_it_can_evolve: z.array(z.string()).min(2).max(4),
  generated_at: z.string().optional(),
  model_used: z.string().optional(),
  confidence_score: z.number().min(0).max(1).optional(),
});

export type AnalyticsOutput = z.infer<typeof AnalyticsOutputSchema>;

/**
 * Structured Description Schema (used in Year 2-3)
 */
export const StructuredDescriptionSchema = z.object({
  what_this_means: z.array(z.string()).min(3).max(5),
  who_typically_shows_this: z.array(z.string()).min(2).max(4),
  what_it_typically_indicates: z.array(z.string()).min(2).max(4),
  what_to_be_mindful_of: z.array(z.string()).min(2).max(4),
  how_it_can_evolve: z.array(z.string()).min(2).max(4),
});

export type StructuredDescription = z.infer<typeof StructuredDescriptionSchema>;

/**
 * Simple Text Description Schema (for Year 1 simple descriptions)
 */
export const TextDescriptionSchema = z.string().min(50).max(500);
