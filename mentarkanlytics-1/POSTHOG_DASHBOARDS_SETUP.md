# PostHog Dashboards Setup Guide

## Recommended Dashboards

### 1. User Engagement Dashboard

**Purpose**: Monitor overall user engagement and activity

**Metrics to Add**:
- **Total Events** (last 7 days)
- **Unique Users** (last 7 days)
- **Events per User** (average)
- **Top Events** (table)
- **Homepage Views** (line chart)
- **Diagnostic Starts** (line chart)
- **Diagnostic Completions** (line chart)

**How to Create**:
1. Go to PostHog Dashboard → **Dashboards**
2. Click **New Dashboard**
3. Name: "User Engagement"
4. Add insights:
   - **Total Events**: Event count
   - **Unique Users**: Unique users
   - **Top Events**: Event breakdown
   - **Homepage Views**: Filter `homepage_viewed`
   - **Diagnostic Starts**: Filter `diagnostic_started`
   - **Diagnostic Completions**: Filter `diagnostic_completed`

---

### 2. Conversion Dashboard

**Purpose**: Track conversion metrics and funnel performance

**Metrics to Add**:
- **Homepage → Diagnostic Conversion Rate**
- **Diagnostic → Payment Conversion Rate**
- **Homepage → Payment Conversion Rate**
- **Payment Success Rate**
- **Payment Failure Rate**
- **PDF Export Rate**

**How to Create**:
1. Go to PostHog Dashboard → **Dashboards**
2. Click **New Dashboard**
3. Name: "Conversion Metrics"
4. Add insights:
   - Link to funnels created earlier
   - **Payment Success Rate**: `payment_completed` / `payment_initiated`
   - **Payment Failure Rate**: `payment_failed` / `payment_initiated`
   - **PDF Export Rate**: `pdf_exported` / `diagnostic_results_viewed`

---

### 3. Diagnostic Performance Dashboard

**Purpose**: Monitor diagnostic flow performance

**Metrics to Add**:
- **Diagnostic Completion Rate**
- **Average Time to Complete** (from `time_taken_seconds`)
- **Question Answer Rate**
- **Results View Rate**
- **Diagnostic Starts by Exam Type** (JEE vs NEET)
- **Diagnostic Starts by Attempt Type** (first_time vs repeater)

**How to Create**:
1. Go to PostHog Dashboard → **Dashboards**
2. Click **New Dashboard**
3. Name: "Diagnostic Performance"
4. Add insights:
   - **Completion Rate**: `diagnostic_completed` / `diagnostic_started`
   - **Average Time**: Average of `time_taken_seconds` property
   - **Results View Rate**: `diagnostic_results_viewed` / `diagnostic_completed`
   - **Breakdown by Exam Type**: Group by `exam_type` property

---

### 4. Payment Analytics Dashboard

**Purpose**: Monitor payment flow and revenue

**Metrics to Add**:
- **Payment Initiation Rate**
- **Payment Success Rate**
- **Payment Failure Rate**
- **Total Revenue** (sum of `amount` from `payment_completed`)
- **Average Payment Amount**
- **Payment Failures by Reason**

**How to Create**:
1. Go to PostHog Dashboard → **Dashboards**
2. Click **New Dashboard**
3. Name: "Payment Analytics"
4. Add insights:
   - **Success Rate**: `payment_completed` / `payment_initiated`
   - **Failure Rate**: `payment_failed` / `payment_initiated`
   - **Total Revenue**: Sum of `amount` from `payment_completed` events
   - **Average Amount**: Average of `amount` property
   - **Failures by Reason**: Breakdown by `reason` property

---

### 5. User Journey Dashboard

**Purpose**: Track user paths through the application

**Metrics to Add**:
- **Homepage Views**
- **JEE/NEET CTA Clicks**
- **Graduate Analytics CTA Clicks**
- **Diagnostic Starts**
- **Possibility Starts**
- **Graduate Analytics Starts**
- **Path Selection Breakdown**

**How to Create**:
1. Go to PostHog Dashboard → **Dashboards**
2. Click **New Dashboard**
3. Name: "User Journey"
4. Add insights:
   - Event counts for each step
   - Breakdown by `cta_type` for homepage clicks
   - Breakdown by `exam_type` for diagnostics

---

## Dashboard Setup Steps

### Creating a Dashboard

1. **Navigate to Dashboards**:
   - PostHog Dashboard → **Dashboards**
   - Or: https://us.i.posthog.com/dashboard

2. **Create New Dashboard**:
   - Click **New Dashboard**
   - Enter name and description
   - Choose layout (grid or list)

3. **Add Insights**:
   - Click **Add Insight**
   - Choose insight type (Trend, Funnel, Table, etc.)
   - Configure filters and properties
   - Save insight

4. **Arrange Dashboard**:
   - Drag and drop insights to arrange
   - Resize insights as needed
   - Save dashboard

---

## Insight Types

### Trend Insights
- **Use for**: Event counts over time
- **Example**: Daily homepage views, diagnostic starts

### Funnel Insights
- **Use for**: Conversion funnels
- **Example**: Homepage → Diagnostic → Payment

### Table Insights
- **Use for**: Breakdowns and lists
- **Example**: Top events, events by exam type

### Number Insights
- **Use for**: Single metrics
- **Example**: Total users, conversion rate

---

## Recommended Refresh Settings

- **Refresh Interval**: Daily (or real-time for active monitoring)
- **Time Range**: Last 30 days (adjustable)
- **Auto-refresh**: Enable for live dashboards

---

## Sharing Dashboards

1. **Team Access**:
   - Share dashboard with team members
   - Set permissions (view/edit)

2. **Export**:
   - Export dashboard as image/PDF
   - Share reports with stakeholders

---

## Alerts Setup

### Conversion Rate Alerts

1. **Set Up Alert**:
   - Go to Dashboard → **Alerts**
   - Create new alert
   - Choose metric (e.g., conversion rate)
   - Set threshold (e.g., < 10%)
   - Set notification method (email/Slack)

2. **Recommended Alerts**:
   - Payment success rate drops below 80%
   - Diagnostic completion rate drops below 50%
   - Homepage conversion rate drops below 5%

---

## Next Steps

1. Create dashboards listed above
2. Set up alerts for key metrics
3. Review dashboards weekly
4. Share with team
5. Use insights to optimize user experience

---

## Quick Links

- **PostHog Dashboard**: https://us.i.posthog.com
- **Funnels**: https://us.i.posthog.com/funnels
- **Dashboards**: https://us.i.posthog.com/dashboard
- **Events**: https://us.i.posthog.com/events
