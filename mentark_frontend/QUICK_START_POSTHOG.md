# Quick Start: PostHog Setup & Deployment

## 🚀 Step-by-Step Guide

### Step 1: Add Environment Variables to Vercel (REQUIRED)

**Before deploying, add these in Vercel Dashboard:**

1. Go to: https://vercel.com/dashboard
2. Click on project: **mentarkanlytics-i8hu**
3. Go to: **Settings** → **Environment Variables**
4. Add these 2 variables:

**Variable 1:**
- Name: `NEXT_PUBLIC_POSTHOG_KEY`
- Value: `phc_G1fqzEgekQfRrVJGDpZIITFZ8YjVdaa1qnH90IsXsEc`
- Environments: ✅ Production ✅ Preview ✅ Development

**Variable 2:**
- Name: `NEXT_PUBLIC_POSTHOG_HOST`
- Value: `https://us.i.posthog.com`
- Environments: ✅ Production ✅ Preview ✅ Development

**⚠️ IMPORTANT**: Add these BEFORE deploying, or PostHog won't work!

---

### Step 2: Deploy to Vercel

After adding environment variables, run:

```bash
cd "c:\Projects\mentark analytics\mentarkanlytics"
$env:VERCEL_TOKEN="AQZTrLr3ptbwoBgu3nR5AQFO"
npx vercel --prod --token $env:VERCEL_TOKEN --yes
```

---

### Step 3: Verify PostHog is Working

1. Visit: https://www.mentark.com
2. Open browser console (F12)
3. Look for: `[PostHog] Initialized successfully`
4. Navigate through the app
5. Check PostHog: https://us.i.posthog.com/events
6. You should see events appearing!

---

### Step 4: Set Up Your First Funnel

1. Go to: https://us.i.posthog.com/funnels
2. Click **New Funnel**
3. Name: "Homepage to Payment"
4. Add steps:
   - `homepage_viewed`
   - `homepage_cta_clicked`
   - `diagnostic_started`
   - `diagnostic_completed`
   - `payment_initiated`
   - `payment_completed`
5. Click **Save**

---

### Step 5: Create Your First Dashboard

1. Go to: https://us.i.posthog.com/dashboard
2. Click **New Dashboard**
3. Name: "Key Metrics"
4. Add insights:
   - **Total Events** (last 7 days)
   - **Unique Users** (last 7 days)
   - **Homepage Views** (filter: `homepage_viewed`)
   - **Diagnostic Completions** (filter: `diagnostic_completed`)
   - **Payment Completions** (filter: `payment_completed`)
5. Click **Save**

---

## ✅ Done!

Your PostHog analytics is now live and tracking events!

**Next**: Monitor your dashboards daily and optimize based on data.
