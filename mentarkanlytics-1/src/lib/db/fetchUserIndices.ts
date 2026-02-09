/**
 * FETCH USER INDICES
 * 
 * Helper functions to fetch user indices from database.
 * Used for analytics visualizations and profile displays.
 */

import { supabaseAdmin } from '../supabase/admin';

export interface PsychologicalIndex {
  index_name: string;
  score: number; // 0.0 - 1.0
}

export interface AcademicIndex {
  index_name: string;
  score: number; // 0.0 - 1.0
}

/**
 * Fetch psychological indices for a user
 */
export async function fetchPsychologicalIndices(userId: string): Promise<PsychologicalIndex[]> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  const { data, error } = await supabaseAdmin
    .from('user_signal_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1)
    .order('index_name');

  if (error) {
    throw new Error(`Failed to fetch psychological indices: ${error.message}`);
  }

  if (!data) {
    return [];
  }

  // Validate and clamp scores
  return data.map(row => ({
    index_name: row.index_name,
    score: Math.max(0.0, Math.min(1.0, Number(row.score))),
  }));
}

/**
 * Fetch academic indices for a user
 */
export async function fetchAcademicIndices(userId: string): Promise<AcademicIndex[]> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  const { data, error } = await supabaseAdmin
    .from('user_academic_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1)
    .order('index_name');

  if (error) {
    throw new Error(`Failed to fetch academic indices: ${error.message}`);
  }

  if (!data) {
    return [];
  }

  // Validate and clamp scores
  return data.map(row => ({
    index_name: row.index_name,
    score: Math.max(0.0, Math.min(1.0, Number(row.score))),
  }));
}

/**
 * Fetch both psychological and academic indices
 */
export async function fetchAllIndices(userId: string): Promise<{
  psychological: PsychologicalIndex[];
  academic: AcademicIndex[];
}> {
  const [psychological, academic] = await Promise.all([
    fetchPsychologicalIndices(userId),
    fetchAcademicIndices(userId),
  ]);

  return { psychological, academic };
}

