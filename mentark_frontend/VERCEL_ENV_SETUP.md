# Vercel Environment Variables Setup for PostHog

## Required Environment Variables

Add these to your Vercel project:

1. **NEXT_PUBLIC_POSTHOG_KEY**
   - Value: `phc_G1fqzEgekQfRrVJGDpZIITFZ8YjVdaa1qnH90IsXsEc`
   - Environment: Production, Preview, Development

2. **NEXT_PUBLIC_POSTHOG_HOST**
   - Value: `https://us.i.posthog.com`
   - Environment: Production, Preview, Development

## How to Add in Vercel Dashboard

1. Go to: https://vercel.com/dashboard
2. Select your project: `mentarkanlytics-i8hu`
3. Go to: **Settings** → **Environment Variables**
4. Click **Add New**
5. Add each variable:
   - **Name**: `NEXT_PUBLIC_POSTHOG_KEY`
   - **Value**: `phc_G1fqzEgekQfRrVJGDpZIITFZ8YjVdaa1qnH90IsXsEc`
   - **Environment**: Select all (Production, Preview, Development)
   - Click **Save**
6. Repeat for `NEXT_PUBLIC_POSTHOG_HOST`

## After Adding Variables

1. **Redeploy** your project (or wait for next deployment)
2. Verify events are appearing in PostHog dashboard

## Verification

After deployment, check:
- PostHog dashboard shows events from production
- No console errors in browser
- Events have correct properties
