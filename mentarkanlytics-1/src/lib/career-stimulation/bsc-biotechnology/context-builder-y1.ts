import { BScBiotechAnalytics, BScBiotechSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY1(
  analytics: BScBiotechAnalytics,
  signals: BScBiotechSignals,
  age: number = 17
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age);
  return {
    ...context,
    year: 1,
    financialPressure: 'low',
    incomeUrgency: 'low',
    familySupport: 'high'
  };
}

