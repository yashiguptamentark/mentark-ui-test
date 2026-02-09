import { BScPhysicsAnalyticsStructured, BScPhysicsSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY1(
  analytics: BScPhysicsAnalyticsStructured,
  signals: BScPhysicsSignals,
  age: number = 17,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age, profile);
  return { ...context, year: 1, financialPressure: 'low', incomeUrgency: 'low', familySupport: 'high' };
}

