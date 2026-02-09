# PostHog Complete Setup - Action Plan

## ✅ What's Been Done

1. ✅ **PostHog Installed**: `posthog-js` package added
2. ✅ **Initialization**: PostHog configured in `instrumentation-client.ts`
3. ✅ **Analytics Utility**: Type-safe tracking functions created
4. ✅ **Tracking Implemented**: Events added to all key flows
5. ✅ **Code Committed**: All changes pushed to Git
6. ✅ **Documentation**: Complete guides created

---

## 🎯 What You Need to Do Now

### 1. Add Environment Variables to Vercel (5 minutes)

**CRITICAL**: Do this FIRST before deploying!

1. Open: https://vercel.com/dashboard
2. Click: **mentarkanlytics-i8hu** project
3. Go to: **Settings** → **Environment Variables**
4. Click: **Add New**

**Add Variable 1:**
```
Name: NEXT_PUBLIC_POSTHOG_KEY
Value: phc_G1fqzEgekQfRrVJGDpZIITFZ8YjVdaa1qnH90IsXsEc
Environments: ✅ Production ✅ Preview ✅ Development
```

**Add Variable 2:**
```
Name: NEXT_PUBLIC_POSTHOG_HOST
Value: https://us.i.posthog.com
Environments: ✅ Production ✅ Preview ✅ Development
```

5. Click **Save** for each

---

### 2. Deploy to Vercel (2 minutes)

After adding environment variables, run:

```powershell
cd "c:\Projects\mentark analytics\mentarkanlytics"
$env:VERCEL_TOKEN="AQZTrLr3ptbwoBgu3nR5AQFO"
npx vercel --prod --token $env:VERCEL_TOKEN --yes
```

---

### 3. Verify PostHog is Working (5 minutes)

1. Visit: https://www.mentark.com
2. Open browser console (F12)
3. Look for: `[PostHog] Initialized successfully`
4. Navigate through the app:
   - Click homepage CTAs
   - Start a diagnostic
   - View results
5. Check PostHog: https://us.i.posthog.com/events
6. You should see events appearing!

---

### 4. Set Up PostHog Funnels (10 minutes)

**Quick Setup:**

1. Go to: https://us.i.posthog.com/funnels
2. Click **New Funnel**
3. Name: **"Homepage to Payment"**
4. Add these steps in order:
   - `homepage_viewed`
   - `homepage_cta_clicked` (filter: `cta_type = 'jee_neet'`)
   - `diagnostic_started`
   - `diagnostic_completed`
   - `payment_initiated`
   - `payment_completed`
5. Click **Save**

**See full guide**: `POSTHOG_FUNNELS_SETUP.md`

---

### 5. Create PostHog Dashboards (15 minutes)

**Quick Setup:**

1. Go to: https://us.i.posthog.com/dashboard
2. Click **New Dashboard**
3. Name: **"Key Metrics"**
4. Add these insights:

   **Insight 1: Total Events**
   - Type: Number
   - Event: Any event
   - Time range: Last 7 days

   **Insight 2: Homepage Views**
   - Type: Trend
   - Event: `homepage_viewed`
   - Time range: Last 7 days

   **Insight 3: Diagnostic Completions**
   - Type: Trend
   - Event: `diagnostic_completed`
   - Time range: Last 7 days

   **Insight 4: Payment Completions**
   - Type: Trend
   - Event: `payment_completed`
   - Time range: Last 7 days

5. Click **Save**

**See full guide**: `POSTHOG_DASHBOARDS_SETUP.md`

---

## 📊 Events Being Tracked

### Homepage
- `homepage_viewed` - When homepage loads
- `homepage_cta_clicked` - When user clicks CTA
- `homepage_section_scrolled` - When user scrolls to section

### Diagnostic Flow
- `diagnostic_started` - When diagnostic begins
- `question_answered` - Each question answered
- `diagnostic_completed` - When diagnostic finishes
- `diagnostic_results_viewed` - When results page loads

### Payment Flow
- `payment_initiated` - When payment button clicked
- `payment_completed` - When payment succeeds
- `payment_failed` - When payment fails
- `payment_success_page_viewed` - Success page view
- `payment_failure_page_viewed` - Failure page view

### Other
- `pdf_exported` - When PDF is downloaded
- `graduate_analytics_started` - When graduate flow starts

---

## 🔍 Monitoring Checklist

### Daily (5 minutes)
- [ ] Check PostHog dashboard for events
- [ ] Verify no errors in console
- [ ] Check event volume is normal

### Weekly (30 minutes)
- [ ] Review funnel conversion rates
- [ ] Identify drop-off points
- [ ] Check payment success rate
- [ ] Review diagnostic completion rate

### Monthly (1 hour)
- [ ] Analyze trends
- [ ] Compare month-over-month
- [ ] Identify optimization opportunities
- [ ] Share insights with team

---

## 📚 Documentation Files

1. **QUICK_START_POSTHOG.md** - Quick reference
2. **POSTHOG_SETUP.md** - Detailed setup guide
3. **POSTHOG_IMPLEMENTATION_SUMMARY.md** - What was implemented
4. **POSTHOG_FUNNELS_SETUP.md** - Funnel creation guide
5. **POSTHOG_DASHBOARDS_SETUP.md** - Dashboard creation guide
6. **DEPLOYMENT_CHECKLIST.md** - Deployment steps
7. **VERCEL_ENV_SETUP.md** - Environment variables guide

---

## 🎯 Success Criteria

✅ PostHog initialized in browser console  
✅ Events appearing in PostHog dashboard  
✅ Funnels showing conversion rates  
✅ Dashboards displaying key metrics  
✅ No errors in production  

---

## 🆘 Troubleshooting

### Events Not Appearing?

1. **Check Environment Variables**:
   - Verify in Vercel dashboard
   - Ensure they're set for Production
   - Redeploy after adding

2. **Check Browser Console**:
   - Look for PostHog errors
   - Check network tab for PostHog requests
   - Verify initialization message

3. **Check PostHog Dashboard**:
   - Verify project key is correct
   - Check event filters
   - Ensure events aren't filtered

### Need Help?

- PostHog Docs: https://posthog.com/docs
- PostHog Community: https://posthog.com/questions
- Check documentation files in project

---

## ✅ Next Actions

1. ⏳ **Add environment variables** in Vercel (5 min)
2. ⏳ **Deploy to production** (2 min)
3. ⏳ **Verify events** are appearing (5 min)
4. ⏳ **Set up funnels** (10 min)
5. ⏳ **Create dashboards** (15 min)

**Total Time**: ~40 minutes

---

**Status**: ✅ Code ready, waiting for environment variables and deployment
