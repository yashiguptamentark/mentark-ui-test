# PostHog Funnels Setup Guide

## Key Funnels to Create

### 1. Homepage to Diagnostic Completion Funnel

**Purpose**: Track conversion from homepage visit to diagnostic completion

**Steps**:
1. `homepage_viewed`
2. `homepage_cta_clicked` (filter: `cta_type = 'jee_neet'`)
3. `diagnostic_started` (filter: `exam_type = 'jee'` OR `exam_type = 'neet'`)
4. `diagnostic_completed`
5. `diagnostic_results_viewed`

**How to Create**:
1. Go to PostHog Dashboard → **Funnels**
2. Click **New Funnel**
3. Add steps in order above
4. Add filters as needed
5. Save as "Homepage → Diagnostic Completion"

---

### 2. Diagnostic to Payment Funnel

**Purpose**: Track conversion from diagnostic completion to payment

**Steps**:
1. `diagnostic_completed`
2. `diagnostic_results_viewed`
3. `payment_initiated`
4. `payment_completed`

**How to Create**:
1. Go to PostHog Dashboard → **Funnels**
2. Click **New Funnel**
3. Add steps in order above
4. Save as "Diagnostic → Payment"

---

### 3. Homepage to Payment Funnel

**Purpose**: Track overall conversion from homepage to payment

**Steps**:
1. `homepage_viewed`
2. `homepage_cta_clicked`
3. `payment_initiated`
4. `payment_completed`

**How to Create**:
1. Go to PostHog Dashboard → **Funnels**
2. Click **New Funnel**
3. Add steps in order above
4. Save as "Homepage → Payment"

---

### 4. Graduate Analytics Funnel

**Purpose**: Track graduate analytics user journey

**Steps**:
1. `homepage_viewed`
2. `homepage_cta_clicked` (filter: `cta_type = 'graduate_analytics'`)
3. `graduate_analytics_started`
4. (Add more steps as you track them)

**How to Create**:
1. Go to PostHog Dashboard → **Funnels**
2. Click **New Funnel**
3. Add steps in order above
4. Save as "Graduate Analytics Journey"

---

## Funnel Analysis Tips

### Conversion Rates
- Monitor drop-off at each step
- Identify where users are leaving
- Optimize high drop-off points

### Time to Convert
- Check average time between steps
- Identify bottlenecks
- Optimize slow steps

### Segmentation
- Segment by exam type (JEE vs NEET)
- Segment by attempt type (first_time vs repeater)
- Compare conversion rates

---

## Setting Up Funnels in PostHog

1. **Navigate to Funnels**:
   - Dashboard → **Product Analytics** → **Funnels**
   - Or direct link: https://us.i.posthog.com/funnels

2. **Create New Funnel**:
   - Click **New Funnel** button
   - Add event steps
   - Set filters for each step
   - Choose conversion window (e.g., 7 days)

3. **Save and Monitor**:
   - Give funnel a descriptive name
   - Save funnel
   - Set up alerts for conversion rate drops

---

## Recommended Funnel Settings

- **Conversion Window**: 7 days (users may return)
- **Breakdown**: By exam type, attempt type
- **Time Range**: Last 30 days (adjustable)
- **Refresh**: Daily automatic refresh

---

## Next Steps

1. Create funnels listed above
2. Monitor conversion rates weekly
3. Set up alerts for significant drops
4. Use insights to optimize user journey
