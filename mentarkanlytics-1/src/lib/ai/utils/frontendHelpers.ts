/**
 * FRONTEND HELPERS FOR AI STATUS
 * 
 * Utility functions for frontend to handle AIBlock responses.
 * Ensures consistent rendering logic across all analytics pages.
 */

import React from 'react';
import { AIBlock, isAISuccess, isAIFallback, isAIUnavailable } from '../contracts/AIBlock';

/**
 * Get AI content with fallback handling
 * 
 * Returns the AI data if available, or null if unavailable.
 * Frontend should check status before rendering.
 */
export function getAIContent<T>(ai: AIBlock<T> | null | undefined): T | null {
  if (!ai) return null;
  return ai.data;
}

/**
 * Check if AI content should be rendered
 * 
 * Returns true if AI content is available and should be displayed.
 */
export function shouldRenderAI(ai: AIBlock<any> | null | undefined): boolean {
  if (!ai) return false;
  return ai.status === 'success' || ai.status === 'fallback';
}

/**
 * Get user-friendly status message
 */
export function getAIStatusMessage(ai: AIBlock<any> | null | undefined): string {
  if (!ai) {
    return 'AI insights are unavailable.';
  }

  switch (ai.status) {
    case 'success':
      return 'AI insights are available.';
    case 'fallback':
      return 'AI insights are using simplified analysis based on your data.';
    case 'unavailable':
      return 'AI insights are temporarily unavailable.';
    default:
      return 'AI status is unknown.';
  }
}

/**
 * Get CSS class for AI status indicator
 */
export function getAIStatusClass(ai: AIBlock<any> | null | undefined): string {
  if (!ai) return 'ai-unavailable';
  
  switch (ai.status) {
    case 'success':
      return 'ai-success';
    case 'fallback':
      return 'ai-fallback';
    case 'unavailable':
      return 'ai-unavailable';
    default:
      return 'ai-unknown';
  }
}

/**
 * Render AI content with status awareness
 * 
 * Example usage:
 * ```tsx
 * {renderAIContent(data.ai, (content) => (
 *   <AIDescriptionCard content={content} />
 * ))}
 * ```
 */
export function renderAIContent<T>(
  ai: AIBlock<T> | null | undefined,
  renderFn: (content: T) => React.ReactNode,
  fallbackFn?: () => React.ReactNode
): React.ReactNode {
  if (!ai) {
    return fallbackFn ? fallbackFn() : null;
  }

  if (isAISuccess(ai)) {
    return renderFn(ai.data);
  }

  if (isAIFallback(ai)) {
    // Render fallback content but indicate it's simplified
    return React.createElement(
      React.Fragment,
      null,
      renderFn(ai.data),
      React.createElement('div', { className: 'text-xs text-muted-foreground mt-2' },
        'Simplified analysis - AI insights temporarily unavailable'
      )
    );
  }

  if (isAIUnavailable(ai)) {
    return fallbackFn ? fallbackFn() : React.createElement('div', { className: 'text-sm text-muted-foreground' },
      'AI insights are temporarily unavailable. Your analytics data is still available below.'
    );
  }

  return null;
}

/**
 * Determines if a banner should be shown for the current AI status.
 * Typically, banners are shown for 'fallback' and 'unavailable' statuses.
 */
export function shouldShowAIStatusBanner(ai: AIBlock<any> | null | undefined): boolean {
  if (!ai) return false;
  return ai.status === 'fallback' || ai.status === 'unavailable';
}

