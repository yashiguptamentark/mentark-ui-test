// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

const sentryDsn = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN;

// Only initialize Sentry if DSN is provided
if (sentryDsn) {
  Sentry.init({
    dsn: sentryDsn,

    // Debug mode in development
    debug: process.env.NODE_ENV === 'development',

    // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1, // Lower in production

    // Enable logs to be sent to Sentry
    enableLogs: true,

    // Environment
    environment: process.env.NODE_ENV || 'development',

    // Enable sending user PII (Personally Identifiable Information)
    // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
    sendDefaultPii: true,
  });
} else if (process.env.NODE_ENV === 'development') {
  // Warn in development if Sentry DSN is missing
  console.warn('[Sentry] SENTRY_DSN or NEXT_PUBLIC_SENTRY_DSN is not set. Sentry error tracking is disabled.');
}
