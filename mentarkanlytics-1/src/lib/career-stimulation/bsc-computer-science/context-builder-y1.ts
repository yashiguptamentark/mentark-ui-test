/**
 * Context Builder for B.Sc CS Year 1
 */

import { BScCSAnalytics, BScCSSignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY1(
  analytics: BScCSAnalytics,
  signals: BScCSSignals,
  age: number = 17
): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age);
  
  // Year 1 overrides
  return {
    ...context,
    year: 1,
    financialPressure: 'low', // Year 1 is exploration, no pressure
    incomeUrgency: 'low',
    familySupport: 'high'
  };
}

