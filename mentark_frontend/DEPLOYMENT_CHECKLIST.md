# PostHog Deployment Checklist

## ✅ Step 1: Add Environment Variables to Vercel

**IMPORTANT**: Do this BEFORE deploying!

### Via Vercel Dashboard (Recommended)

1. Go to: https://vercel.com/dashboard
2. Select project: **mentarkanlytics-i8hu**
3. Navigate to: **Settings** → **Environment Variables**
4. Click **Add New** for each variable:

#### Variable 1: NEXT_PUBLIC_POSTHOG_KEY
- **Name**: `NEXT_PUBLIC_POSTHOG_KEY`
- **Value**: `phc_G1fqzEgekQfRrVJGDpZIITFZ8YjVdaa1qnH90IsXsEc`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development
- Click **Save**

#### Variable 2: NEXT_PUBLIC_POSTHOG_HOST
- **Name**: `NEXT_PUBLIC_POSTHOG_HOST`
- **Value**: `https://us.i.posthog.com`
- **Environments**: ✅ Production, ✅ Preview, ✅ Development
- Click **Save**

### Verification
- Both variables should appear in the list
- They should be enabled for all environments

---

## ✅ Step 2: Deploy to Vercel

After adding environment variables, deploy:

```bash
cd "c:\Projects\mentark analytics\mentarkanlytics"
$env:VERCEL_TOKEN="AQZTrLr3ptbwoBgu3nR5AQFO"
npx vercel --prod --token $env:VERCEL_TOKEN --yes
```

---

## ✅ Step 3: Verify PostHog Tracking

After deployment:

1. **Visit Production Site**: https://www.mentark.com
2. **Navigate through the app**:
   - Visit homepage
   - Click CTAs
   - Start a diagnostic
   - Complete payment flow (test mode)
3. **Check PostHog Dashboard**:
   - Go to: https://us.i.posthog.com
   - Navigate to **Activity** or **Events**
   - Verify events are appearing
   - Check event properties

---

## ✅ Step 4: Set Up PostHog Monitoring

### A. Create Funnels

See: `POSTHOG_FUNNELS_SETUP.md`

**Quick Setup**:
1. Go to: https://us.i.posthog.com/funnels
2. Create funnel: "Homepage → Diagnostic → Payment"
3. Add steps:
   - `homepage_viewed`
   - `homepage_cta_clicked`
   - `diagnostic_started`
   - `diagnostic_completed`
   - `payment_initiated`
   - `payment_completed`

### B. Create Dashboards

See: `POSTHOG_DASHBOARDS_SETUP.md`

**Quick Setup**:
1. Go to: https://us.i.posthog.com/dashboard
2. Create dashboard: "User Engagement"
3. Add insights:
   - Total Events (last 7 days)
   - Unique Users
   - Homepage Views
   - Diagnostic Starts
   - Diagnostic Completions
   - Payment Completions

### C. Set Up Alerts

1. Go to: **Dashboards** → **Alerts**
2. Create alerts for:
   - Payment success rate < 80%
   - Diagnostic completion rate < 50%
   - Homepage conversion rate < 5%

---

## ✅ Step 5: Test in Development

The dev server should be running at: http://localhost:3000

**Test Steps**:
1. Open browser: http://localhost:3000
2. Open browser console (F12)
3. Look for PostHog initialization message
4. Navigate through the app
5. Check PostHog dashboard for events

**Expected Console Output**:
```
[PostHog] Initialized successfully
```

**If you see errors**:
- Check `.env.local` has PostHog variables
- Restart dev server after adding env vars
- Check browser console for errors

---

## ✅ Step 6: Monitor Production

After deployment:

1. **Daily Checks**:
   - Review PostHog dashboard
   - Check conversion rates
   - Monitor error rates

2. **Weekly Reviews**:
   - Analyze funnel performance
   - Identify drop-off points
   - Optimize based on data

3. **Monthly Reports**:
   - User engagement trends
   - Conversion improvements
   - Revenue metrics

---

## Troubleshooting

### Events Not Appearing

1. **Check Environment Variables**:
   - Verify in Vercel dashboard
   - Ensure they're set for Production
   - Redeploy after adding

2. **Check Browser Console**:
   - Look for PostHog errors
   - Check network tab for PostHog requests
   - Verify PostHog is initialized

3. **Check PostHog Dashboard**:
   - Verify project key is correct
   - Check event filters
   - Ensure events aren't being filtered out

### Build Errors

1. **TypeScript Errors**:
   - Run: `npx tsc --noEmit`
   - Fix any errors before deploying

2. **Missing Imports**:
   - Check all files have correct imports
   - Verify `@/lib/posthog/analytics` path

---

## Quick Reference

- **PostHog Dashboard**: https://us.i.posthog.com
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Production Site**: https://www.mentark.com
- **Dev Server**: http://localhost:3000

---

## Status

- ✅ PostHog installed and configured
- ✅ Tracking events implemented
- ⏳ Environment variables (add in Vercel)
- ⏳ Deploy to production
- ⏳ Set up funnels and dashboards
