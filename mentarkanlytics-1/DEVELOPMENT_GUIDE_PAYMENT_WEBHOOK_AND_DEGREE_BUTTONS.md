# 🛠️ DEVELOPMENT GUIDE: Payment Webhook & Degree Differentiation Buttons

**Document Version:** 1.0  
**Date:** January 2025  
**Target Audience:** Development Team  
**Status:** Implementation Ready

---

## 📋 TABLE OF CONTENTS

1. [Payment Webhook Implementation](#1-payment-webhook-implementation)
2. [Degree Differentiation Buttons](#2-degree-differentiation-buttons)
3. [Database Schema Requirements](#3-database-schema-requirements)
4. [Implementation Steps](#4-implementation-steps)
5. [Testing Checklist](#5-testing-checklist)
6. [Reference Files](#6-reference-files)

---

## 1. PAYMENT WEBHOOK IMPLEMENTATION

### 1.1 Current Status

**File Location:** `src/app/api/payments/webhook/route.ts`

**Current Implementation:**
- ✅ Webhook signature verification (working)
- ✅ Event parsing (working)
- ✅ Event type switching (working)
- ❌ **TODO:** Database integration (lines 50-52, 61-62, 71, 80-81)
- ❌ **TODO:** Access granting after payment
- ❌ **TODO:** Email notifications
- ❌ **TODO:** Refund handling with access revocation

### 1.2 What Needs to Be Done

#### Step 1: Create Database Helper Functions

**New File:** `src/lib/database/payments.ts`

**Purpose:** Centralized functions for payment database operations

**Functions to Create:**

1. **`savePaymentToDatabase()`**
   - Save payment record to `payments` table
   - Extract payment data from webhook payload
   - Handle payment status updates

2. **`grantUserAccess()`**
   - Create `user_access` record after successful payment
   - Link payment to access record
   - Set expiration if needed (or NULL for lifetime)

3. **`revokeUserAccess()`**
   - Mark access as inactive when refund processed
   - Update `user_access.is_active = false`
   - Log revocation reason

4. **`updatePaymentStatus()`**
   - Update payment status in database
   - Handle status transitions (pending → completed → refunded)

**Reference Pattern:**
- Look at existing database operations in API routes
- Use Supabase client pattern from other routes
- Follow error handling from `src/app/api/payments/verify/route.ts`

#### Step 2: Update Webhook Handler

**File to Modify:** `src/app/api/payments/webhook/route.ts`

**Changes Required:**

**For `payment.authorized` and `payment.captured` events (lines 47-57):**

```typescript
case 'payment.authorized':
case 'payment.captured':
  // Extract payment data from payload
  const paymentEntity = payload.payment.entity;
  const orderId = paymentEntity.order_id;
  const paymentId = paymentEntity.id;
  const amount = paymentEntity.amount; // in paise
  const userId = paymentEntity.notes?.user_id; // from order notes
  
  // 1. Save/update payment in database
  await savePaymentToDatabase({
    orderId,
    paymentId,
    amount,
    userId,
    status: 'completed',
    productType: paymentEntity.notes?.product_type || 'complete',
    productId: paymentEntity.notes?.product_id || null,
  });
  
  // 2. Grant access to user
  if (userId) {
    await grantUserAccess({
      userId,
      paymentId,
      accessType: paymentEntity.notes?.product_type || 'complete',
      productId: paymentEntity.notes?.product_id || null,
    });
  }
  
  // 3. Send confirmation email (async, don't block)
  // TODO: Implement email service
  // sendPaymentConfirmationEmail(userId, paymentId);
  
  logger.info('[payments/webhook] Payment processed successfully', {
    paymentId,
    orderId,
    userId: userId || 'unknown',
  });
  break;
```

**For `payment.failed` event (lines 59-67):**

```typescript
case 'payment.failed':
  const failedPayment = payload.payment.entity;
  const failedOrderId = failedPayment.order_id;
  const failedPaymentId = failedPayment.id;
  const failedUserId = failedPayment.notes?.user_id;
  
  // Update payment status to failed
  await updatePaymentStatus({
    paymentId: failedPaymentId,
    orderId: failedOrderId,
    status: 'failed',
    failureReason: failedPayment.error_description || 'Payment failed',
  });
  
  // TODO: Send failure notification email
  // sendPaymentFailureEmail(failedUserId, failedPaymentId);
  
  logger.warn('[payments/webhook] Payment failed', {
    paymentId: failedPaymentId,
    orderId: failedOrderId,
    userId: failedUserId || 'unknown',
  });
  break;
```

**For `order.paid` event (lines 69-75):**

```typescript
case 'order.paid':
  const paidOrder = payload.order.entity;
  const paidOrderId = paidOrder.id;
  
  // Update order status (if you have order tracking)
  // This is a backup event, payment.captured is primary
  logger.info('[payments/webhook] Order paid (backup event)', {
    orderId: paidOrderId,
  });
  break;
```

**For `refund.created` and `refund.processed` events (lines 77-86):**

```typescript
case 'refund.created':
case 'refund.processed':
  const refundEntity = payload.refund.entity;
  const refundPaymentId = refundEntity.payment_id;
  const refundId = refundEntity.id;
  const refundAmount = refundEntity.amount;
  
  // 1. Update payment status to refunded
  await updatePaymentStatus({
    paymentId: refundPaymentId,
    status: 'refunded',
    refundId,
    refundAmount,
  });
  
  // 2. Revoke user access
  await revokeUserAccess({
    paymentId: refundPaymentId,
    reason: 'refund_processed',
  });
  
  // TODO: Send refund confirmation email
  // sendRefundConfirmationEmail(userId, refundId);
  
  logger.info('[payments/webhook] Refund processed and access revoked', {
    refundId,
    paymentId: refundPaymentId,
  });
  break;
```

### 1.3 Webhook Configuration

**Razorpay Dashboard Setup:**

1. **Go to:** Razorpay Dashboard → Settings → Webhooks
2. **Add Webhook URL:** `https://yourdomain.com/api/payments/webhook`
3. **Select Events:**
   - `payment.authorized`
   - `payment.captured`
   - `payment.failed`
   - `order.paid`
   - `refund.created`
   - `refund.processed`
4. **Copy Webhook Secret:** Add to environment variables as `RAZORPAY_WEBHOOK_SECRET`

**Environment Variable:**
```env
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret_here
```

**Reference:** `src/lib/utils/env.ts` (line 101) - already configured

### 1.4 Error Handling

**Important Considerations:**

1. **Idempotency:** Webhooks can be sent multiple times
   - Check if payment already processed before saving
   - Use database unique constraints on `payment_id`

2. **User ID Extraction:**
   - Store `user_id` in order notes when creating order
   - Extract from `payment.notes.user_id` in webhook
   - Fallback: Query database by `order_id` to find user

3. **Async Operations:**
   - Database operations: Synchronous (must complete)
   - Email sending: Asynchronous (don't block webhook response)
   - Use queue system for emails (optional)

4. **Webhook Response:**
   - Always return `200 OK` within 5 seconds
   - Log errors but don't fail webhook (Razorpay will retry)

---

## 2. DEGREE DIFFERENTIATION BUTTONS

### 2.1 Purpose

Add payment/product selection buttons that are **differentiated by degree type**. This allows:
- Different pricing per degree category
- Different product offerings per degree
- Personalized payment CTAs based on degree
- Better user experience with relevant options

### 2.2 Where to Add Buttons

#### Location 1: Analytics Results Pages

**Files to Modify:**
- `src/app/graduate-analytics/ba-general-y1/results/page.tsx`
- `src/app/graduate-analytics/ba-general-y2/results/page.tsx`
- `src/app/graduate-analytics/ba-general-y3/results/page.tsx`
- All other degree results pages (B.Sc, Engineering, Commerce, etc.)

**Placement:**
- After preview content (blurred sections)
- Before gated premium content
- As floating CTA at bottom of page

#### Location 2: Simulation/Path Pages

**Files to Modify:**
- `src/app/graduate-analytics/*/path-selection/page.tsx`
- `src/app/graduate-analytics/*/path-stimulation/page.tsx`

**Placement:**
- After Slide 1 (Path Context)
- Between slides (when user tries to see next slide)

#### Location 3: Payment Gate Component

**New File:** `src/components/premium/PaymentGate.tsx`

**Purpose:** Reusable payment gate component with degree-specific configuration

### 2.3 Implementation Approach

#### Step 1: Create Degree-Specific Payment Configuration

**New File:** `src/lib/config/degree-payment-config.ts`

**Purpose:** Centralized configuration for degree-based pricing and products

**Structure:**

```typescript
export interface DegreePaymentConfig {
  degreeType: DegreeType;
  analyticsPrice: number;
  simulationPrice: number;
  completePrice: number;
  productId: string; // e.g., 'ba-general-y3', 'bsc-cs-y2'
  ctaText: {
    analytics: string;
    simulation: string;
    complete: string;
  };
  features: {
    analytics: string[];
    simulation: string[];
    complete: string[];
  };
}

export const degreePaymentConfigs: Record<DegreeType, DegreePaymentConfig> = {
  'engineering': {
    degreeType: 'engineering',
    analyticsPrice: 499,
    simulationPrice: 499,
    completePrice: 799, // Bundle discount
    productId: 'engineering-analytics',
    ctaText: {
      analytics: 'Unlock Engineering Analytics - ₹499',
      simulation: 'Unlock Career Simulations - ₹499',
      complete: 'Get Complete Engineering Package - ₹799',
    },
    features: {
      analytics: [
        'Full subject analysis',
        'Career cluster insights',
        'Exportable PDF report',
      ],
      simulation: [
        '5 complete career paths',
        'Hidden costs analysis',
        'Breaking point predictions',
      ],
      complete: [
        'Everything in Analytics',
        'Everything in Simulation',
        'Priority support',
      ],
    },
  },
  'commerce': {
    degreeType: 'commerce',
    analyticsPrice: 399,
    simulationPrice: 399,
    completePrice: 649,
    productId: 'commerce-analytics',
    ctaText: {
      analytics: 'Unlock Commerce Analytics - ₹399',
      simulation: 'Unlock Career Paths - ₹399',
      complete: 'Get Complete Commerce Package - ₹649',
    },
    // ... features
  },
  'science': {
    degreeType: 'science',
    analyticsPrice: 449,
    simulationPrice: 449,
    completePrice: 749,
    productId: 'science-analytics',
    ctaText: {
      analytics: 'Unlock Science Analytics - ₹449',
      simulation: 'Unlock Research Paths - ₹449',
      complete: 'Get Complete Science Package - ₹749',
    },
    // ... features
  },
  'arts': {
    degreeType: 'arts',
    analyticsPrice: 349,
    simulationPrice: 349,
    completePrice: 599,
    productId: 'arts-analytics',
    ctaText: {
      analytics: 'Unlock Arts Analytics - ₹349',
      simulation: 'Unlock Career Journeys - ₹349',
      complete: 'Get Complete Arts Package - ₹599',
    },
    // ... features
  },
  'bpharm': {
    degreeType: 'bpharm',
    analyticsPrice: 499,
    simulationPrice: 499,
    completePrice: 799,
    productId: 'bpharm-analytics',
    ctaText: {
      analytics: 'Unlock Pharmacy Analytics - ₹499',
      simulation: 'Unlock Career Paths - ₹499',
      complete: 'Get Complete Pharmacy Package - ₹799',
    },
    // ... features
  },
};

// Helper function to get config for degree
export function getPaymentConfigForDegree(
  degreeType: DegreeType | null,
  stream?: Stream | null,
  year?: number | null
): DegreePaymentConfig | null {
  if (!degreeType) return null;
  
  const baseConfig = degreePaymentConfigs[degreeType];
  if (!baseConfig) return null;
  
  // Generate productId with stream and year if provided
  if (stream && year) {
    const productId = `${stream}-y${year}`;
    return {
      ...baseConfig,
      productId,
    };
  }
  
  return baseConfig;
}
```

#### Step 2: Create Degree-Aware Payment Gate Component

**New File:** `src/components/premium/DegreePaymentGate.tsx`

**Purpose:** Payment gate component that adapts based on degree type

**Props Interface:**

```typescript
interface DegreePaymentGateProps {
  degreeType: DegreeType;
  stream?: Stream | null;
  year?: number | null;
  productType: 'analytics' | 'simulation' | 'complete';
  position?: 'inline' | 'sticky' | 'modal';
  teaserText?: string;
  onPaymentSuccess?: (paymentId: string, orderId: string) => void;
}
```

**Implementation Logic:**

1. **Get Payment Config:**
   - Use `getPaymentConfigForDegree()` to get degree-specific config
   - Extract price, CTA text, and features

2. **Render Payment Button:**
   - Use existing `PaymentButton` component
   - Pass degree-specific amount and description
   - Include `product_type` and `product_id` in order notes

3. **Display Features:**
   - Show relevant features list based on product type
   - Use degree-specific CTA text
   - Apply degree-specific styling (use gradient from degree config)

**Reference Components:**
- `src/components/payments/PaymentButton.tsx` - Payment button
- `src/components/graduate/DegreeTypeScreen.tsx` - Degree styling patterns
- `src/lib/data/graduate-data.ts` - Degree configurations

#### Step 3: Update Payment Order Creation

**File to Modify:** `src/app/api/payments/create-order/route.ts`

**Changes Required:**

When creating order, include degree information in notes:

```typescript
// In create-order route, add to notes:
const order = await razorpay.orders.create({
  amount: amountInPaise,
  currency: 'INR',
  receipt: `receipt_${Date.now()}`,
  notes: {
    description: description || "Payment for services",
    user_id: userId, // Add user ID
    product_type: body.productType || 'complete', // Add product type
    product_id: body.productId || null, // Add product ID (degree-stream-year)
    degree_type: body.degreeType || null, // Add degree type
    stream: body.stream || null, // Add stream
    year: body.year || null, // Add year
  },
});
```

**Update PaymentButton Component:**

**File to Modify:** `src/components/payments/PaymentButton.tsx`

**Add Props:**

```typescript
interface PaymentButtonProps {
  // ... existing props
  productType?: 'analytics' | 'simulation' | 'complete';
  productId?: string;
  degreeType?: DegreeType;
  stream?: Stream | null;
  year?: number | null;
}
```

**Update Order Creation Call:**

```typescript
// In handlePayment function, update body:
body: JSON.stringify({
  amount,
  currency,
  receipt: `receipt_${Date.now()}`,
  productType, // Add
  productId, // Add
  degreeType, // Add
  stream, // Add
  year, // Add
  notes: {
    description: description || "Payment for services",
  },
}),
```

#### Step 4: Integrate into Results Pages

**Example Integration in Analytics Results Page:**

```typescript
// In results page component
import { DegreePaymentGate } from '@/components/premium/DegreePaymentGate';
import { getPaymentConfigForDegree } from '@/lib/config/degree-payment-config';

// Get degree context (from URL params or context)
const degreeType = 'arts'; // or extract from page route
const stream = 'ba_general'; // or extract from page route
const year = 3; // or extract from page route

// Get payment config
const paymentConfig = getPaymentConfigForDegree(degreeType, stream, year);

// Render payment gate
{!hasAccess && (
  <DegreePaymentGate
    degreeType={degreeType}
    stream={stream}
    year={year}
    productType="analytics"
    position="inline"
    teaserText="Unlock your complete analytics report"
    onPaymentSuccess={(paymentId, orderId) => {
      // Refresh page or update access status
      router.refresh();
    }}
  />
)}
```

### 2.4 Styling by Degree

**Use Degree Gradients:**

Reference the gradient patterns from `src/lib/data/graduate-data.ts`:

- **Engineering:** `from-blue-500 to-cyan-400`
- **Commerce:** `from-emerald-500 to-teal-400`
- **Science:** `from-purple-500 to-violet-400`
- **Arts:** `from-rose-500 to-pink-400`
- **Pharmacy:** `from-orange-500 to-amber-400`

**Apply to Payment Gate:**

```typescript
// In DegreePaymentGate component
const degreeConfig = degreeOptions.find(d => d.id === degreeType);
const gradientClass = degreeConfig?.gradient || 'from-blue-500 to-indigo-600';

// Apply to button
<PaymentButton
  className={`bg-gradient-to-r ${gradientClass}`}
  // ... other props
/>
```

---

## 3. DATABASE SCHEMA REQUIREMENTS

### 3.1 Payments Table

**Migration File:** `database/migrations/XXX_payments_table.sql`

```sql
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  order_id VARCHAR(255) UNIQUE NOT NULL,
  payment_id VARCHAR(255) UNIQUE,
  amount INTEGER NOT NULL, -- Amount in paise
  currency VARCHAR(3) DEFAULT 'INR',
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  product_type VARCHAR(50) NOT NULL, -- 'analytics', 'simulation', 'complete'
  product_id VARCHAR(255), -- e.g., 'ba-general-y3', 'bsc-cs-y2'
  degree_type VARCHAR(50), -- 'engineering', 'commerce', etc.
  stream VARCHAR(50), -- 'ba_general', 'cs_it', etc.
  year INTEGER, -- 1, 2, 3, or 4
  refund_id VARCHAR(255),
  refund_amount INTEGER,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  verified_at TIMESTAMP WITH TIME ZONE,
  refunded_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_payments_payment_id ON payments(payment_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_product ON payments(product_type, product_id);
CREATE INDEX idx_payments_degree ON payments(degree_type, stream, year);
```

### 3.2 User Access Table

**Migration File:** `database/migrations/XXX_user_access_table.sql`

```sql
CREATE TABLE IF NOT EXISTS user_access (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  payment_id UUID REFERENCES payments(id) ON DELETE SET NULL,
  access_type VARCHAR(50) NOT NULL, -- 'analytics', 'simulation', 'complete'
  product_id VARCHAR(255) NOT NULL, -- e.g., 'ba-general-y3', 'bsc-cs-y2'
  degree_type VARCHAR(50),
  stream VARCHAR(50),
  year INTEGER,
  granted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE, -- NULL = lifetime access
  revoked_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE,
  revocation_reason TEXT
);

CREATE INDEX idx_user_access_user_id ON user_access(user_id);
CREATE INDEX idx_user_access_product ON user_access(product_id, access_type);
CREATE INDEX idx_user_access_active ON user_access(user_id, is_active) WHERE is_active = TRUE;
CREATE INDEX idx_user_access_degree ON user_access(degree_type, stream, year);
```

### 3.3 Migration Execution

**Run migrations in order:**
1. Create `payments` table first
2. Create `user_access` table second (references payments)

**Reference:** Follow pattern from `database/migrations/001_initial_schema.sql`

---

## 4. IMPLEMENTATION STEPS

### Phase 1: Database Setup (Day 1)

1. **Create migration files:**
   - `database/migrations/XXX_payments_table.sql`
   - `database/migrations/XXX_user_access_table.sql`

2. **Run migrations:**
   - Execute in Supabase SQL Editor
   - Verify tables created correctly

3. **Test database:**
   - Insert test payment record
   - Insert test access record
   - Verify foreign key constraints

### Phase 2: Database Helper Functions (Day 1-2)

1. **Create file:** `src/lib/database/payments.ts`

2. **Implement functions:**
   - `savePaymentToDatabase()`
   - `grantUserAccess()`
   - `revokeUserAccess()`
   - `updatePaymentStatus()`

3. **Test functions:**
   - Unit tests for each function
   - Test error handling

### Phase 3: Webhook Integration (Day 2)

1. **Update webhook handler:**
   - Modify `src/app/api/payments/webhook/route.ts`
   - Add database calls for each event type
   - Add error handling

2. **Test webhook:**
   - Use Razorpay test webhooks
   - Verify database updates
   - Check access granting

### Phase 4: Payment Configuration (Day 2-3)

1. **Create config file:**
   - `src/lib/config/degree-payment-config.ts`
   - Define all degree configurations

2. **Test configuration:**
   - Verify all degrees have configs
   - Test helper functions

### Phase 5: Payment Gate Component (Day 3)

1. **Create component:**
   - `src/components/premium/DegreePaymentGate.tsx`
   - Implement degree-aware logic

2. **Update PaymentButton:**
   - Add new props for degree info
   - Update order creation

3. **Test component:**
   - Render with different degrees
   - Verify pricing displays correctly
   - Test payment flow

### Phase 6: Integration (Day 3-4)

1. **Integrate into results pages:**
   - Add to analytics results pages
   - Add to simulation pages
   - Test on all degree types

2. **Update order creation API:**
   - Add degree info to notes
   - Test order creation

3. **End-to-end testing:**
   - Complete payment flow
   - Verify access granting
   - Test refund flow

---

## 5. TESTING CHECKLIST

### 5.1 Webhook Testing

- [ ] Webhook signature verification works
- [ ] `payment.authorized` event saves to database
- [ ] `payment.captured` event grants access
- [ ] `payment.failed` event updates status
- [ ] `refund.processed` event revokes access
- [ ] Webhook handles duplicate events (idempotency)
- [ ] Webhook returns 200 OK within 5 seconds
- [ ] Errors are logged but don't fail webhook

### 5.2 Payment Flow Testing

- [ ] Order creation includes degree info in notes
- [ ] Payment button shows correct price for degree
- [ ] Payment completion triggers access grant
- [ ] User can access premium content after payment
- [ ] Payment success page displays correctly
- [ ] Payment failure handled gracefully

### 5.3 Degree Differentiation Testing

- [ ] Engineering degree shows correct pricing (₹499/₹799)
- [ ] Commerce degree shows correct pricing (₹399/₹649)
- [ ] Science degree shows correct pricing (₹449/₹749)
- [ ] Arts degree shows correct pricing (₹349/₹599)
- [ ] Pharmacy degree shows correct pricing (₹499/₹799)
- [ ] CTA text is degree-specific
- [ ] Features list is degree-specific
- [ ] Styling uses degree gradients

### 5.4 Database Testing

- [ ] Payment records saved correctly
- [ ] Access records created after payment
- [ ] Access revoked after refund
- [ ] Foreign key constraints work
- [ ] Indexes improve query performance
- [ ] No duplicate payments (unique constraints)

### 5.5 Edge Cases

- [ ] Payment without user_id (anonymous)
- [ ] Payment with invalid degree type
- [ ] Webhook with missing signature
- [ ] Webhook with invalid signature
- [ ] Duplicate webhook events
- [ ] Refund for non-existent payment
- [ ] Access check for non-existent user

---

## 6. REFERENCE FILES

### 6.1 Existing Payment Files

- **Payment Button:** `src/components/payments/PaymentButton.tsx`
- **Payment Verification:** `src/app/api/payments/verify/route.ts`
- **Order Creation:** `src/app/api/payments/create-order/route.ts`
- **Webhook Handler:** `src/app/api/payments/webhook/route.ts`
- **Razorpay Client:** `src/lib/razorpay/client.ts`

### 6.2 Existing Degree Files

- **Degree Data:** `src/lib/data/graduate-data.ts`
- **Degree Types:** `src/lib/types/graduate.ts`
- **Degree Screen:** `src/components/graduate/DegreeTypeScreen.tsx`
- **Graduate Analytics Page:** `src/app/graduate-analytics/page.tsx`

### 6.3 Database Files

- **Schema Example:** `database/migrations/001_initial_schema.sql`
- **Supabase Schema:** `database/supabase_schema.sql`

### 6.4 Utility Files

- **User Storage:** `src/lib/utils/user-storage.ts`
- **Cookies:** `src/lib/utils/cookies.ts`
- **Environment:** `src/lib/utils/env.ts`
- **Logger:** `src/lib/utils/logger.ts`

### 6.5 Related Documentation

- **Product Design Plan:** `PRODUCT_DESIGN_PLAN_PREVIEW_TO_PAYMENT.md` (if exists)
- **Launch Readiness:** `PRODUCTION_LAUNCH_READINESS_REPORT.md`
- **Tech Stack:** `TECH_STACK.md`

---

## 7. ENVIRONMENT VARIABLES

### Required Variables

```env
# Razorpay Configuration
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

# Database (Supabase)
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Verification

Check that all variables are set:
- `src/lib/utils/env.ts` - Environment variable definitions
- `ENV_VARIABLES_CHECKLIST.md` - Complete checklist

---

## 8. COMMON ISSUES & SOLUTIONS

### Issue 1: Webhook Signature Verification Fails

**Solution:**
- Verify `RAZORPAY_WEBHOOK_SECRET` is set correctly
- Check that raw body is used (not parsed JSON)
- Ensure signature header is `x-razorpay-signature`

### Issue 2: User ID Not Found in Webhook

**Solution:**
- Store `user_id` in order notes when creating order
- Extract from `payment.notes.user_id` in webhook
- Fallback: Query `payments` table by `order_id` to find user

### Issue 3: Access Not Granted After Payment

**Solution:**
- Check webhook is processing `payment.captured` event
- Verify `grantUserAccess()` function is called
- Check database for `user_access` record
- Verify `is_active = true`

### Issue 4: Degree-Specific Pricing Not Showing

**Solution:**
- Verify `getPaymentConfigForDegree()` returns correct config
- Check degree type is passed correctly to component
- Verify config file has all degree types defined

### Issue 5: Payment Button Not Working

**Solution:**
- Check Razorpay script is loaded
- Verify `NEXT_PUBLIC_RAZORPAY_KEY_ID` is set
- Check browser console for errors
- Verify order creation API is working

---

## 9. DEPLOYMENT CHECKLIST

### Pre-Deployment

- [ ] All migrations run successfully
- [ ] Webhook URL configured in Razorpay dashboard
- [ ] Environment variables set in production
- [ ] Database indexes created
- [ ] Error logging configured (Sentry)

### Deployment

- [ ] Deploy code to production
- [ ] Verify webhook endpoint is accessible
- [ ] Test webhook with Razorpay test events
- [ ] Verify payment flow works end-to-end
- [ ] Check database records are created

### Post-Deployment

- [ ] Monitor webhook logs for errors
- [ ] Monitor payment success rate
- [ ] Check access granting is working
- [ ] Verify refund flow works
- [ ] Monitor performance metrics

---

## 10. SUPPORT & QUESTIONS

### For Technical Questions

- **Webhook Issues:** Check Razorpay documentation
- **Database Issues:** Check Supabase documentation
- **Payment Flow:** Review existing payment code

### For Implementation Help

- Review reference files listed in Section 6
- Check existing patterns in codebase
- Follow error handling patterns from existing routes

---

**Document End**

**Last Updated:** January 2025  
**Maintained By:** Development Team  
**Next Review:** After implementation completion
