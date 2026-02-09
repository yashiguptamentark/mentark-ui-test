# PostHog Analytics Setup Complete ✅

## Installation Summary

PostHog has been successfully integrated into your Next.js application.

### ✅ Completed Steps

1. **Package Installed**
   - `posthog-js` added to dependencies

2. **Environment Variables Added**
   - `NEXT_PUBLIC_POSTHOG_KEY` - Your PostHog project API key
   - `NEXT_PUBLIC_POSTHOG_HOST` - PostHog host (US region: https://us.i.posthog.com)
   - Added to `.env.local`

3. **Initialization Setup**
   - PostHog initialized in `src/instrumentation-client.ts`
   - Automatic pageview tracking enabled
   - Works alongside existing Sentry setup

4. **Analytics Utility Created**
   - Type-safe event tracking functions in `src/lib/posthog/analytics.ts`
   - Predefined event helpers for common actions

---

## Environment Variables

Your `.env.local` now includes:

```env
NEXT_PUBLIC_POSTHOG_KEY=phc_G1fqzEgekQfRrVJGDpZIITFZ8YjVdaa1qnH90IsXsEc
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

**⚠️ Important:** Add these same variables to your Vercel production environment:
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`
3. Redeploy for changes to take effect

---

## How to Use PostHog Analytics

### Basic Event Tracking

```typescript
import { trackEvent } from '@/lib/posthog/analytics';

// Track a custom event
trackEvent('button_clicked', {
  button_name: 'get_started',
  page: 'homepage'
});
```

### Predefined Event Helpers

```typescript
import { 
  diagnosticEvents, 
  paymentEvents, 
  exportEvents,
  graduateEvents 
} from '@/lib/posthog/analytics';

// Track diagnostic flow
diagnosticEvents.started('neet', 'first_time', '12th');
diagnosticEvents.questionAnswered('neet', 'q_123', answer);
diagnosticEvents.completed('neet', 1200); // time in seconds

// Track payment
paymentEvents.initiated(999, 'INR', 'premium');
paymentEvents.completed(999, 'INR', 'order_123');

// Track PDF export
exportEvents.pdfExported('diagnostic_report');

// Track graduate analytics
graduateEvents.started('bsc-cs', 1);
graduateEvents.pathSelected('bsc-cs', 'software_engineering');
```

### User Identification

```typescript
import { identifyUser, setUserProperties } from '@/lib/posthog/analytics';

// Identify a user (after login/signup)
identifyUser(userId, {
  email: user.email,
  name: user.name,
  exam_type: 'neet'
});

// Update user properties
setUserProperties({
  subscription_status: 'premium',
  last_active: new Date().toISOString()
});

// Reset on logout
import { resetUser } from '@/lib/posthog/analytics';
resetUser();
```

---

## Next Steps: Add Tracking to Key Pages

### 1. Diagnostic Pages

Add to `src/app/diagnostic/*/page.tsx`:

```typescript
'use client';
import { useEffect } from 'react';
import { diagnosticEvents } from '@/lib/posthog/analytics';

export default function DiagnosticPage() {
  useEffect(() => {
    diagnosticEvents.started('neet', 'first_time', '12th');
  }, []);
  
  // ... rest of component
}
```

### 2. Payment Pages

Add to `src/components/payments/PaymentButton.tsx`:

```typescript
import { paymentEvents } from '@/lib/posthog/analytics';

const handlePayment = () => {
  paymentEvents.initiated(amount, 'INR', 'premium');
  // ... payment logic
};
```

### 3. Results Pages

Add to `src/app/diagnostic/*/results/page.tsx`:

```typescript
useEffect(() => {
  diagnosticEvents.resultsViewed('neet');
}, []);
```

### 4. PDF Export

Add to PDF export functions:

```typescript
import { exportEvents } from '@/lib/posthog/analytics';

exportEvents.pdfExported('diagnostic_report');
```

---

## Verify Installation

1. **Start your dev server:**
   ```bash
   npm run dev
   ```

2. **Visit your app** and navigate around

3. **Check PostHog Dashboard:**
   - Go to https://us.i.posthog.com
   - Navigate to "Activity" or "Events"
   - You should see pageview events appearing

4. **Test Manual Event:**
   ```typescript
   import { trackEvent } from '@/lib/posthog/analytics';
   trackEvent('test_event', { test: true });
   ```

---

## PostHog Features Available

✅ **Product Analytics** - Track events and user behavior  
✅ **Web Analytics** - Automatic pageview tracking  
✅ **Conversion Funnels** - Analyze user journeys  
✅ **User Cohorts** - Segment users by properties  
✅ **Session Replay** - Can be enabled later if needed  
✅ **Feature Flags** - Can be added later if needed  

---

## Troubleshooting

### Events Not Appearing

1. **Check Environment Variables:**
   - Verify `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` are set
   - Restart dev server after adding env vars

2. **Check Browser Console:**
   - Look for PostHog initialization messages
   - Check for any errors

3. **Verify PostHog Key:**
   - Ensure the key is correct in PostHog dashboard
   - Check project settings → API keys

4. **Check Network Tab:**
   - Look for requests to `us.i.posthog.com`
   - Verify they're not blocked by ad blockers

### PostHog Not Initializing

- Check that `instrumentation-client.ts` is being loaded
- Verify Next.js version supports instrumentation (you're on 16.1.3 ✅)
- Check browser console for errors

---

## Production Deployment

Before deploying to production:

1. ✅ Add environment variables to Vercel
2. ✅ Test tracking in development
3. ✅ Add tracking to key user actions
4. ✅ Set up dashboards in PostHog
5. ✅ Configure funnels for conversion tracking

---

## Useful PostHog Resources

- [PostHog Docs](https://posthog.com/docs)
- [Next.js Integration Guide](https://posthog.com/docs/integrate/client/nextjs)
- [Event Tracking Best Practices](https://posthog.com/docs/getting-started/send-events)
- [Creating Funnels](https://posthog.com/docs/user-guides/funnels)

---

## Support

If you encounter issues:
1. Check PostHog dashboard for event delivery
2. Review browser console for errors
3. Check PostHog documentation
4. Contact PostHog support if needed

---

**Setup completed on:** 2026-01-21  
**PostHog Region:** US (Virginia)  
**Status:** ✅ Ready to track events
