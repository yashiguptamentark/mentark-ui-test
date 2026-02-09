/**
 * Context Builder for B.Sc CS Year 3
 */

import { BScCSAnalytics, BScCSSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY3(
  analytics: BScCSAnalytics,
  signals: BScCSSignals,
  age: number = 19
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age);
  
  // Year 3 overrides - critical decisions
  return {
    ...context,
    year: 3,
    financialPressure: context.financialPressure, // Use computed value
    incomeUrgency: context.incomeUrgency // Use computed value
  };
}

