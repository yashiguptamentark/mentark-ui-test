# Cookie Implementation - Hybrid Approach

## Overview

This document describes the hybrid cookie + sessionStorage approach implemented in the Mentark Analytics application.

## Architecture

### Storage Strategy

1. **Cookies** - For data that needs server-side access:
   - User ID (`mentark_user_id`)
   - Anonymous ID (`mentark_anonymous_id`)
   - Payment session (`mentark_payment_session`)

2. **sessionStorage** - For client-side only data:
   - Analytics results (temporary)
   - Form data
   - UI state

3. **localStorage** - For persistent client-side data:
   - Anonymous ID (backup)
   - User preferences (future)

## Key Files

### Core Utilities

- `src/lib/utils/cookies.ts` - Cookie utilities for client and server
- `src/lib/utils/user-storage.ts` - Unified storage interface (hybrid approach)
- `src/lib/utils/cookie-migration-helper.ts` - Migration and sync helpers

### Updated Components

- `src/app/graduate-analytics/questions/page.tsx` - Uses hybrid storage
- `src/app/api/analytics/engineering/route.ts` - Reads from cookies
- `src/app/api/payments/*` - Payment flow uses cookies
- `src/components/payments/PaymentButton.tsx` - Payment session in cookies

## Usage

### Client-Side (React Components)

```typescript
import { setUserId, getUserId } from '@/lib/utils/user-storage';

// Set user ID (stores in both cookie and sessionStorage)
setUserId(userId);

// Get user ID (checks cookie first, then sessionStorage)
const userId = getUserId();
```

### Server-Side (API Routes)

```typescript
import { getServerUserId, createUserIdCookie } from '@/lib/utils/cookies';

// Get user ID from cookie (with fallback to query params)
const userId = await getServerUserId(req);

// Set user ID cookie in response
const response = NextResponse.json({ ... });
response.headers.append('Set-Cookie', createUserIdCookie(userId));
```

## Benefits

1. **Server-Side Access** - API routes can read user_id from cookies
2. **Backward Compatibility** - Still works with sessionStorage
3. **Payment Persistence** - Payment sessions survive redirects
4. **Future-Ready** - Easy to add authentication later

## Migration Status

- ✅ Cookie utilities created
- ✅ User ID storage updated
- ✅ Payment flow uses cookies
- ✅ Engineering analytics API updated
- ⚠️ Other API routes still use query params (can be updated gradually)
- ⚠️ Some client components still use sessionStorage directly (backward compatible)

## Next Steps (When Adding Authentication)

1. Add auth token cookie
2. Add refresh token cookie (httpOnly)
3. Update middleware to validate tokens
4. Add logout functionality to clear cookies
