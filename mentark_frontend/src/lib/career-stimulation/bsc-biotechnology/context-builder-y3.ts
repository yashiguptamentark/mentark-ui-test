import { BScBiotechAnalytics, BScBiotechSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY3(
  analytics: BScBiotechAnalytics,
  signals: BScBiotechSignals,
  age: number = 19
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age);
  return {
    ...context,
    year: 3,
    financialPressure: context.financialPressure,
    incomeUrgency: context.incomeUrgency
  };
}

