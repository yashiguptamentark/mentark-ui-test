/**
 * PostHog Analytics Utility
 * 
 * Type-safe helper functions for tracking events in PostHog
 * Use these functions throughout the app for consistent event tracking
 */

import posthog from 'posthog-js';

/**
 * Check if PostHog is initialized
 */
export function isPostHogInitialized(): boolean {
  if (typeof window === 'undefined') return false;
  return posthog.__loaded || false;
}

/**
 * Track a custom event
 * 
 * @param eventName - Name of the event (e.g., 'diagnostic_started', 'payment_completed')
 * @param properties - Additional properties to attach to the event
 */
export function trackEvent(
  eventName: string,
  properties?: Record<string, any>
): void {
  if (typeof window === 'undefined' || !isPostHogInitialized()) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[PostHog] Event not tracked (PostHog not initialized):', eventName, properties);
    }
    return;
  }

  try {
    posthog.capture(eventName, properties);
  } catch (error) {
    console.error('[PostHog] Error tracking event:', error);
  }
}

/**
 * Identify a user
 * 
 * @param userId - Unique identifier for the user
 * @param properties - User properties (email, name, etc.)
 */
export function identifyUser(
  userId: string,
  properties?: Record<string, any>
): void {
  if (typeof window === 'undefined' || !isPostHogInitialized()) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[PostHog] User not identified (PostHog not initialized):', userId, properties);
    }
    return;
  }

  try {
    posthog.identify(userId, properties);
  } catch (error) {
    console.error('[PostHog] Error identifying user:', error);
  }
}

/**
 * Reset user identification (on logout)
 */
export function resetUser(): void {
  if (typeof window === 'undefined' || !isPostHogInitialized()) {
    return;
  }

  try {
    posthog.reset();
  } catch (error) {
    console.error('[PostHog] Error resetting user:', error);
  }
}

/**
 * Set user properties
 * 
 * @param properties - Properties to set on the current user
 */
export function setUserProperties(properties: Record<string, any>): void {
  if (typeof window === 'undefined' || !isPostHogInitialized()) {
    return;
  }

  try {
    posthog.setPersonProperties(properties);
  } catch (error) {
    console.error('[PostHog] Error setting user properties:', error);
  }
}

/**
 * Track page view manually (usually automatic, but can be used for custom tracking)
 */
export function trackPageView(path?: string): void {
  if (typeof window === 'undefined' || !isPostHogInitialized()) {
    return;
  }

  try {
    if (path) {
      posthog.capture('$pageview', { $current_url: path });
    } else {
      posthog.capture('$pageview');
    }
  } catch (error) {
    console.error('[PostHog] Error tracking page view:', error);
  }
}

// Predefined event tracking functions for common actions

/**
 * Track diagnostic flow events
 */
export const diagnosticEvents = {
  started: (examType: 'neet' | 'jee', attemptType: 'first_time' | 'repeater', year?: string) => {
    trackEvent('diagnostic_started', {
      exam_type: examType,
      attempt_type: attemptType,
      year,
    });
  },
  questionAnswered: (examType: string, questionId: string, answer: any) => {
    trackEvent('question_answered', {
      exam_type: examType,
      question_id: questionId,
      // Don't send full answer to avoid PII, just metadata
      answer_length: typeof answer === 'string' ? answer.length : JSON.stringify(answer).length,
    });
  },
  completed: (examType: string, timeTaken?: number) => {
    trackEvent('diagnostic_completed', {
      exam_type: examType,
      time_taken_seconds: timeTaken,
    });
  },
  resultsViewed: (examType: string) => {
    trackEvent('diagnostic_results_viewed', {
      exam_type: examType,
    });
  },
};

/**
 * Track possibility flow events
 */
export const possibilityEvents = {
  started: (examType: 'neet' | 'jee', attemptType: 'first_time' | 'repeater') => {
    trackEvent('possibility_started', {
      exam_type: examType,
      attempt_type: attemptType,
    });
  },
  completed: (examType: string) => {
    trackEvent('possibility_completed', {
      exam_type: examType,
    });
  },
  categoriesViewed: (examType: string) => {
    trackEvent('possibility_categories_viewed', {
      exam_type: examType,
    });
  },
};

/**
 * Track graduate analytics events
 */
export const graduateEvents = {
  started: (courseType: string, year?: number) => {
    trackEvent('graduate_analytics_started', {
      course_type: courseType,
      year,
    });
  },
  completed: (courseType: string) => {
    trackEvent('graduate_analytics_completed', {
      course_type: courseType,
    });
  },
  pathSelected: (courseType: string, pathId: string) => {
    trackEvent('career_path_selected', {
      course_type: courseType,
      path_id: pathId,
    });
  },
};

/**
 * Track payment events
 */
export const paymentEvents = {
  initiated: (amount: number, currency: string, plan?: string) => {
    trackEvent('payment_initiated', {
      amount,
      currency,
      plan,
    });
  },
  completed: (amount: number, currency: string, orderId: string) => {
    trackEvent('payment_completed', {
      amount,
      currency,
      order_id: orderId,
    });
  },
  failed: (amount: number, currency: string, reason?: string) => {
    trackEvent('payment_failed', {
      amount,
      currency,
      reason,
    });
  },
};

/**
 * Track export events
 */
export const exportEvents = {
  pdfExported: (exportType: string) => {
    trackEvent('pdf_exported', {
      export_type: exportType,
    });
  },
  shareLinkGenerated: (exportType: string) => {
    trackEvent('share_link_generated', {
      export_type: exportType,
    });
  },
};

/**
 * Track career simulation events
 */
export const simulationEvents = {
  started: (courseType: string, year?: number) => {
    trackEvent('career_simulation_started', {
      course_type: courseType,
      year,
    });
  },
  completed: (courseType: string, pathId?: string) => {
    trackEvent('career_simulation_completed', {
      course_type: courseType,
      path_id: pathId,
    });
  },
};
