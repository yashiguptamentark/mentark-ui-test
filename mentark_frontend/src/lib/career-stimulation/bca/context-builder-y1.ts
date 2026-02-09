import { BCAAnalytics, BCASignals } from './analytics-builder';
import { StudentProfileContext, buildStudentProfileContext } from './context-builder';

export function buildStudentProfileContextY1(analytics: BCAAnalytics, signals: BCASignals, age: number = 17): StudentProfileContext {
  const context = buildStudentProfileContext(analytics, signals, age);
  return { ...context, year: 1, financialPressure: 'low', incomeUrgency: 'low', familySupport: 'high' };
}

