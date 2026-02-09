/**
 * Context Builder for B.Sc CS Year 2
 */

import { BScCSAnalytics, BScCSSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY2(
  analytics: BScCSAnalytics,
  signals: BScCSSignals,
  age: number = 18
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age);
  
  // Year 2 overrides
  return {
    ...context,
    year: 2,
    financialPressure: 'medium', // Year 2 is capability testing
    incomeUrgency: 'medium'
  };
}

