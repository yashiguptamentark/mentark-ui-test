/**
 * Progress tracking utilities for questions
 */

export interface ProgressData {
  currentIndex: number;
  totalQuestions?: number;
  answeredCount?: number;
  startTime: number;
  sectionTimes: Record<string, number>;
  lastSavedAt: number;
  responses?: any;
  multiSelectResponses?: any;
}

const STORAGE_KEY_PREFIX = 'possibility_progress_';

export function getProgressStorageKey(examType: 'neet' | 'jee', attemptType: string): string {
  return `${STORAGE_KEY_PREFIX}${examType}_${attemptType}`;
}

export function saveProgress(
  examType: 'neet' | 'jee',
  attemptType: string,
  data: Partial<ProgressData>
): void {
  const key = getProgressStorageKey(examType, attemptType);
  const existing = loadProgress(examType, attemptType) || ({} as Partial<ProgressData>);
  
  const updatedData: ProgressData = {
    currentIndex: data.currentIndex ?? existing.currentIndex ?? 0,
    startTime: data.startTime ?? existing.startTime ?? Date.now(),
    sectionTimes: data.sectionTimes ?? existing.sectionTimes ?? {},
    responses: data.responses ?? existing.responses,
    multiSelectResponses: data.multiSelectResponses ?? existing.multiSelectResponses,
    totalQuestions: data.totalQuestions ?? existing.totalQuestions,
    answeredCount: data.answeredCount ?? existing.answeredCount,
    lastSavedAt: Date.now(),
  };
  
  try {
    sessionStorage.setItem(key, JSON.stringify(updatedData));
  } catch (error) {
    console.warn('Failed to save progress:', error);
  }
}

export function loadProgress(
  examType: 'neet' | 'jee',
  attemptType: string
): ProgressData | null {
  const key = getProgressStorageKey(examType, attemptType);
  
  try {
    const stored = sessionStorage.getItem(key);
    if (!stored) return null;
    
    const data = JSON.parse(stored) as ProgressData;
    
    // Check if data is still valid (not older than 7 days)
    const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
    if (Date.now() - data.lastSavedAt > maxAge) {
      sessionStorage.removeItem(key);
      return null;
    }
    
    return data;
  } catch (error) {
    console.warn('Failed to load progress:', error);
    return null;
  }
}

export function clearProgress(examType: 'neet' | 'jee', attemptType: string): void {
  const key = getProgressStorageKey(examType, attemptType);
  sessionStorage.removeItem(key);
}

export function trackSectionTime(
  sectionTimes: Record<string, number>,
  section: string,
  timeSpent: number
): Record<string, number> {
  return {
    ...sectionTimes,
    [section]: (sectionTimes[section] || 0) + timeSpent,
  };
}

export function calculateTotalTime(startTime: number): number {
  return Math.round((Date.now() - startTime) / 1000); // Returns seconds
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
}




