// This file configures the initialization of Sentry and PostHog on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/
// https://posthog.com/docs/integrate/client/nextjs

import * as Sentry from "@sentry/nextjs";
import posthog from 'posthog-js';

const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

// Initialize Sentry if DSN is provided
if (sentryDsn) {
  Sentry.init({
    dsn: sentryDsn,

    // Debug mode in development
    debug: process.env.NODE_ENV === 'development',

  // Add optional integrations for additional features
  integrations: [Sentry.replayIntegration()],

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,
  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Define how likely Replay events are sampled.
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 0.1,

  // Define how likely Replay events are sampled when an error occurs.
  replaysOnErrorSampleRate: 1.0,

    // Enable sending user PII (Personally Identifiable Information)
    // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
    sendDefaultPii: true,
  });
} else if (process.env.NODE_ENV === 'development') {
  // Warn in development if Sentry DSN is missing
  console.warn('[Sentry] NEXT_PUBLIC_SENTRY_DSN is not set. Sentry error tracking is disabled.');
}

// Initialize PostHog if key is provided
if (posthogKey && posthogHost && typeof window !== 'undefined') {
  posthog.init(posthogKey, {
    api_host: posthogHost,
    // Enable automatic pageview tracking
    loaded: (posthog) => {
      // Log in both dev and production for verification
      console.log('[PostHog] Initialized successfully');
      // Send a test event to verify installation
      posthog.capture('posthog_initialized', {
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'production',
      });
    },
    // Capture pageviews automatically
    capture_pageview: true,
    // Capture pageleaves automatically
    capture_pageleave: true,
    // Enable session recording (optional, can be enabled later)
    // session_recording: {
    //   maskAllInputs: true,
    //   maskInputOptions: {
    //     password: true,
    //   },
    // },
  });
} else if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
  // Warn in development if PostHog key is missing
  console.warn('[PostHog] NEXT_PUBLIC_POSTHOG_KEY or NEXT_PUBLIC_POSTHOG_HOST is not set. PostHog analytics is disabled.');
}

export const onRouterTransitionStart = sentryDsn ? Sentry.captureRouterTransitionStart : () => {};
