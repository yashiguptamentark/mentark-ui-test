import { BScBiotechAnalytics, BScBiotechSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY2(
  analytics: BScBiotechAnalytics,
  signals: BScBiotechSignals,
  age: number = 18
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age);
  return {
    ...context,
    year: 2,
    financialPressure: 'medium',
    incomeUrgency: 'medium'
  };
}

