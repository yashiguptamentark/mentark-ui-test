# PostHog "Waiting for Events" - Troubleshooting Guide

## Why It Shows "Waiting for Events"

PostHog shows "Waiting for events" because it hasn't received any events from your application yet. This is normal right after installation.

---

## ✅ Quick Verification Steps

### Step 1: Verify Environment Variables Are Set

✅ **Already Done!** Your environment variables are set in Vercel:
- `NEXT_PUBLIC_POSTHOG_KEY` ✅
- `NEXT_PUBLIC_POSTHOG_HOST` ✅

### Step 2: Visit Your Production Site

1. **Go to**: https://www.mentark.com
2. **Open Browser Console** (Press F12)
3. **Look for**: `[PostHog] Initialized successfully`
4. **Navigate** through a few pages
5. **Wait 1-2 minutes** for events to appear

### Step 3: Check PostHog Dashboard

1. **Go to**: https://us.i.posthog.com/events
2. **Look for**: Events should start appearing
3. **Check**: You should see `$pageview` events

---

## 🔍 Common Reasons for "Waiting for Events"

### 1. **No One Has Visited the Site Yet** (Most Common)
- **Solution**: Visit https://www.mentark.com and navigate around
- **Wait**: 1-2 minutes for events to process

### 2. **PostHog Not Initialized**
- **Check**: Browser console for errors
- **Look for**: `[PostHog] Initialized successfully` message
- **If missing**: Check environment variables are correct

### 3. **Ad Blockers Blocking PostHog**
- **Solution**: Disable ad blockers temporarily
- **Or**: Use PostHog's reverse proxy (advanced)

### 4. **Events Being Filtered**
- **Check**: PostHog dashboard filters
- **Solution**: Clear all filters and check again

### 5. **Wrong Project/API Key**
- **Verify**: API key matches PostHog project
- **Check**: Project ID in PostHog dashboard

---

## 🧪 Test PostHog Manually

### Test in Browser Console

1. **Visit**: https://www.mentark.com
2. **Open Console** (F12)
3. **Run this command**:
   ```javascript
   posthog.capture('test_event', { test: true });
   ```
4. **Check PostHog**: Events should appear within 1-2 minutes

### Test in Development

1. **Start dev server**:
   ```bash
   npm run dev
   ```
2. **Visit**: http://localhost:3000
3. **Check console**: Should see `[PostHog] Initialized successfully`
4. **Navigate**: Through a few pages
5. **Check PostHog**: Events should appear

---

## ✅ Verification Checklist

- [ ] Environment variables set in Vercel ✅ (Already done!)
- [ ] Production site visited (https://www.mentark.com)
- [ ] Browser console shows PostHog initialized
- [ ] Waited 1-2 minutes for events to process
- [ ] Checked PostHog dashboard (https://us.i.posthog.com/events)
- [ ] No ad blockers interfering
- [ ] API key is correct

---

## 🚀 Quick Fix Steps

1. **Visit Production Site**:
   - Go to: https://www.mentark.com
   - Navigate to 2-3 different pages
   - Wait 2 minutes

2. **Check PostHog**:
   - Go to: https://us.i.posthog.com/events
   - You should see `$pageview` events

3. **If Still Not Working**:
   - Check browser console for errors
   - Verify API key is correct
   - Try disabling ad blockers
   - Check PostHog project settings

---

## 📊 What Events Should Appear

After visiting the site, you should see:
- `$pageview` - Automatic pageview events
- `homepage_viewed` - When homepage loads
- `homepage_cta_clicked` - When CTAs are clicked
- And more as users interact

---

## 🔧 If Events Still Don't Appear

### Check Browser Console

1. Open: https://www.mentark.com
2. Press F12 (Developer Tools)
3. Go to **Console** tab
4. Look for:
   - ✅ `[PostHog] Initialized successfully` - Good!
   - ❌ Any PostHog errors - Bad, need to fix

### Check Network Tab

1. Open Developer Tools (F12)
2. Go to **Network** tab
3. Filter by: `posthog`
4. Look for requests to: `us.i.posthog.com`
5. Check if requests are successful (200 status)

### Common Errors

**Error: "PostHog key not found"**
- Solution: Verify environment variables in Vercel

**Error: "CORS error"**
- Solution: Check PostHog host URL is correct

**Error: "Network error"**
- Solution: Check internet connection, firewall settings

---

## ✅ Expected Timeline

- **Immediate**: PostHog initializes in browser
- **1-2 minutes**: Events appear in PostHog dashboard
- **5 minutes**: Full event processing complete

---

## 🎯 Next Steps

1. **Visit your production site** (https://www.mentark.com)
2. **Navigate through a few pages**
3. **Wait 2 minutes**
4. **Check PostHog dashboard** (https://us.i.posthog.com/events)
5. **Events should appear!**

If events still don't appear after 5 minutes, check the browser console for errors.
