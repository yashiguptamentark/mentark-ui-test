/**
 * Session tracking and duplicate prevention utilities
 */

export interface SessionData {
  sessionId: string;
  examType: 'neet' | 'jee';
  pathType: 'diagnostic' | 'possibility';
  attemptType: string;
  submittedAt: number;
  responsesHash: string;
}

const SESSION_TRACKING_KEY = 'mentark_session_tracking';
const MAX_SESSIONS_TO_KEEP = 50;

function hashResponses(responses: any): string {
  // Simple hash for responses to detect duplicates
  const str = JSON.stringify(responses);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36);
}

export function generateSessionId(examType: 'neet' | 'jee', pathType: 'diagnostic' | 'possibility', attemptType: string): string {
  return `${examType}_${pathType}_${attemptType}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function trackSession(
  sessionId: string,
  examType: 'neet' | 'jee',
  pathType: 'diagnostic' | 'possibility',
  attemptType: string,
  responses: any
): void {
  try {
    const sessions = getTrackedSessions();
    const responsesHash = hashResponses(responses);
    
    const newSession: SessionData = {
      sessionId,
      examType,
      pathType,
      attemptType,
      submittedAt: Date.now(),
      responsesHash,
    };
    
    sessions.push(newSession);
    
    // Keep only the most recent sessions
    if (sessions.length > MAX_SESSIONS_TO_KEEP) {
      sessions.splice(0, sessions.length - MAX_SESSIONS_TO_KEEP);
    }
    
    localStorage.setItem(SESSION_TRACKING_KEY, JSON.stringify(sessions));
  } catch (error) {
    console.warn('Failed to track session:', error);
  }
}

export function getTrackedSessions(): SessionData[] {
  try {
    const stored = localStorage.getItem(SESSION_TRACKING_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function isDuplicateSubmission(
  examType: 'neet' | 'jee',
  pathType: 'diagnostic' | 'possibility',
  attemptType: string,
  responses: any
): { isDuplicate: boolean; existingSession?: SessionData } {
  try {
    const sessions = getTrackedSessions();
    const responsesHash = hashResponses(responses);
    
    // Check for recent duplicate (within last 5 minutes)
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    
    const duplicate = sessions.find(session => 
      session.examType === examType &&
      session.pathType === pathType &&
      session.attemptType === attemptType &&
      session.responsesHash === responsesHash &&
      session.submittedAt > fiveMinutesAgo
    );
    
    if (duplicate) {
      return { isDuplicate: true, existingSession: duplicate };
    }
    
    return { isDuplicate: false };
  } catch {
    return { isDuplicate: false };
  }
}

export function getSessionHistory(examType?: 'neet' | 'jee', pathType?: 'diagnostic' | 'possibility'): SessionData[] {
  const sessions = getTrackedSessions();
  
  return sessions.filter(session => {
    if (examType && session.examType !== examType) return false;
    if (pathType && session.pathType !== pathType) return false;
    return true;
  }).sort((a, b) => b.submittedAt - a.submittedAt);
}

export function clearOldSessions(daysToKeep: number = 30): void {
  try {
    const sessions = getTrackedSessions();
    const cutoff = Date.now() - (daysToKeep * 24 * 60 * 60 * 1000);
    
    const filtered = sessions.filter(session => session.submittedAt > cutoff);
    localStorage.setItem(SESSION_TRACKING_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.warn('Failed to clear old sessions:', error);
  }
}




