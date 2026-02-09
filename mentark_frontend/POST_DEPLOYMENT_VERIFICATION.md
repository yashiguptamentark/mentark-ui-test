# Post-Deployment Verification Guide

## ✅ Step 1: Deployment Complete
After adding environment variables to Vercel, redeploy to apply changes.

---

## 🔍 Step 2: Verify Redis Connection

### Test Redis Health Endpoint

1. **Open in browser:**
   ```
   https://mentarkanlytics-i8hu-kmfo6493n-ravi-chavans-projects-fa0019b6.vercel.app/api/health/redis
   ```

2. **Expected Response:**
   ```json
   {
     "status": "healthy",
     "connected": true,
     "latency": <number>,
     "timestamp": <timestamp>
   }
   ```

3. **If Redis is not configured:**
   ```json
   {
     "status": "unhealthy",
     "connected": false,
     "error": "Redis configuration missing"
   }
   ```

### Check Redis Features

- ✅ **Caching**: API responses should be faster on subsequent requests
- ✅ **Rate Limiting**: Should prevent abuse (test by making many rapid requests)
- ✅ **Distributed Locking**: Prevents duplicate operations

---

## 📊 Step 3: Verify PostHog Analytics

### Browser Console Check

1. **Visit your site:**
   ```
   https://mentarkanlytics-i8hu-kmfo6493n-ravi-chavans-projects-fa0019b6.vercel.app
   ```

2. **Open Browser Console (F12)**

3. **Look for:**
   ```
   [PostHog] Initialized successfully
   ```

4. **Navigate through the app:**
   - Click homepage CTAs
   - Start a diagnostic
   - View results
   - Try payment flow

5. **Check PostHog Dashboard:**
   - Go to: https://us.i.posthog.com/events
   - You should see events appearing in real-time
   - Look for: `homepage_viewed`, `diagnostic_started`, etc.

---

## 🧪 Step 4: Test Key Features

### 1. Homepage
- [ ] Page loads correctly
- [ ] CTAs are clickable
- [ ] PostHog tracks `homepage_viewed`

### 2. Diagnostic Flow
- [ ] Can start diagnostic
- [ ] Questions load properly
- [ ] Can submit answers
- [ ] Results page displays
- [ ] PostHog tracks diagnostic events

### 3. Analytics Endpoints
- [ ] `/api/analytics/page1` - Returns cached data (check response time)
- [ ] `/api/analytics/ba-y1` - Works with Redis caching
- [ ] Rate limiting works (try 30+ requests quickly)

### 4. Payment Flow
- [ ] Payment button works
- [ ] Can create order
- [ ] Payment verification works
- [ ] PostHog tracks payment events

---

## 📈 Step 5: Monitor Performance

### Check Cache Hit Rates

1. **Make first request** to any analytics endpoint
2. **Make same request again** (should be faster - cached)
3. **Check response headers** for cache indicators

### Monitor Rate Limiting

1. **Make 30+ rapid requests** to same endpoint
2. **Should receive 429 (Too Many Requests)** after limit
3. **Wait 1 minute** - should work again

---

## 🚨 Step 6: Error Monitoring

### Check Sentry

1. **Visit Sentry Dashboard**
2. **Verify errors are being captured**
3. **Check for any Redis connection errors**

### Check Logs

1. **Vercel Dashboard** → **Deployments** → **View Logs**
2. **Look for:**
   - ✅ "Redis client ready"
   - ✅ "[PostHog] Initialized successfully"
   - ❌ Any error messages

---

## ✅ Step 7: Final Checklist

- [ ] Redis health endpoint returns `healthy`
- [ ] PostHog events appearing in dashboard
- [ ] No console errors in browser
- [ ] All API endpoints working
- [ ] Caching working (faster response times)
- [ ] Rate limiting working
- [ ] Payment flow functional
- [ ] Sentry capturing errors (if any)

---

## 🎯 Next Steps After Verification

1. **Set up PostHog Funnels** (see `POSTHOG_FUNNELS_SETUP.md`)
2. **Create PostHog Dashboards** (see `POSTHOG_DASHBOARDS_SETUP.md`)
3. **Monitor Redis metrics** via `/api/health/redis`
4. **Optimize cache TTLs** based on usage patterns
5. **Adjust rate limits** if needed

---

## 🆘 Troubleshooting

### Redis Not Connecting

**Check:**
- `REDIS_URL` is set correctly in Vercel
- Redis instance is running and accessible
- Network/firewall allows connection
- Redis credentials are correct

**Test locally:**
```bash
redis-cli -u $REDIS_URL ping
```

### PostHog Not Working

**Check:**
- `NEXT_PUBLIC_POSTHOG_KEY` is set in Vercel
- `NEXT_PUBLIC_POSTHOG_HOST` is set in Vercel
- Browser console for errors
- PostHog dashboard for events

### Rate Limiting Too Strict

**Adjust in:** `src/lib/middleware/rateLimit.ts`
- Modify `RATE_LIMITS` configuration
- Redeploy after changes

---

## 📞 Support

If issues persist:
1. Check Vercel deployment logs
2. Check browser console for errors
3. Verify all environment variables in Vercel dashboard
4. Test Redis connection separately
5. Check PostHog project settings
