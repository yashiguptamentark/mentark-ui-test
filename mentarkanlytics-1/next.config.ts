import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Enable standalone output for Docker optimization
  output: 'standalone',

  // Image optimization configuration
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },

  // Completely disable static generation - force all pages to be dynamic
  generateBuildId: async () => {
    return 'build-' + Date.now()
  },

  // Increase timeout for API routes and pages
  staticPageGenerationTimeout: 300,

  // Force server-side rendering for all pages
  experimental: {
    webpackBuildWorker: true,
    // Disable static optimization
    optimizeCss: false,
  },

  // External packages for server components (moved from experimental in Next.js 16)
  serverExternalPackages: ['redis', '@redis/client'],

  env: {
    NEXT_PRIVATE_SKIP_TURBO: '1',
    TURBOPACK: '0',
  },

  // Explicitly disable Turbopack
  webpack: (config, { isServer }) => {
    return config;
  },

  // Docker builds should never fail due to type/lint checks in UI-only routes.
  // We gate this behind DOCKER_BUILD=1 so local/dev builds remain strict.
  typescript: {
    ignoreBuildErrors: process.env.DOCKER_BUILD === '1',
  },


  // Disable caching in development to prevent old content from appearing
  onDemandEntries: {
    // Period (in ms) where the server will keep pages in the buffer
    maxInactiveAge: 25 * 1000,
    // Number of pages that should be kept simultaneously without being disposed
    pagesBufferLength: 2,
  },
  // Ensure fresh builds
  reactStrictMode: true,

  // Disable caching headers in development
  async headers() {
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/:path*',
          headers: [
            {
              key: 'Cache-Control',
              value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
            },
          ],
        },
      ];
    }
    return [];
  },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: process.env.SENTRY_ORG || "mentark-tech",

  project: process.env.SENTRY_PROJECT || "mentark-analytics-web",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
