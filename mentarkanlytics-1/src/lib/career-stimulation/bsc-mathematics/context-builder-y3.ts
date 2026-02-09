import { BScMathAnalytics, BScMathSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY3(
  analytics: BScMathAnalytics, 
  signals: BScMathSignals, 
  age: number = 19,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age, profile);
  return { ...context, year: 3, financialPressure: context.financialPressure, incomeUrgency: context.incomeUrgency };
}

