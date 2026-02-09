# Environment Variables Checklist

## ✅ Required for Production

### Database (Supabase)
- [ ] `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key (public)
- [ ] `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key (server-side only)

### AI Services
- [ ] `OPENAI_API_KEY` - OpenAI API key for AI features
- [ ] `GEMINI_API_KEY` - Google Gemini API key (fallback)
- [ ] `PERPLEXITY_API_KEY` - Perplexity API key (optional, for fact-checking)

### Payment Gateway (Razorpay)
- [ ] `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Razorpay public key ID
- [ ] `RAZORPAY_KEY_SECRET` - Razorpay secret key (server-side only)
- [ ] `RAZORPAY_WEBHOOK_SECRET` - Razorpay webhook secret (optional)

### Monitoring & Analytics
- [ ] `NEXT_PUBLIC_SENTRY_DSN` - Sentry error tracking DSN
- [ ] `NEXT_PUBLIC_POSTHOG_KEY` - PostHog analytics key
- [ ] `NEXT_PUBLIC_POSTHOG_HOST` - PostHog host URL (e.g., `https://us.i.posthog.com`)

### Redis (NEW - Required for caching, rate limiting, etc.)
- [ ] `REDIS_URL` - Full Redis connection URL (preferred)
  - OR use separate variables:
  - [ ] `REDIS_HOST` - Redis host
  - [ ] `REDIS_PORT` - Redis port
  - [ ] `REDIS_PASSWORD` - Redis password (if required)

### App Configuration (Optional)
- [ ] `NEXT_PUBLIC_APP_URL` - Application URL (defaults to localhost:3000)
- [ ] `ENABLE_AI_SUGGESTIONS` - Enable/disable AI suggestions (default: true)
- [ ] `ENABLE_COMPARATIVE_ANALYTICS` - Enable comparative analytics (default: false)
- [ ] `ENABLE_DIAGNOSTIC_PERSISTENCE` - Enable diagnostic persistence (default: true)
- [ ] `ENABLE_ACADEMIC_ANALYSIS` - Enable academic analysis (default: true)

---

## 📋 Quick Check Commands

### Check what's in your .env.local:
```powershell
# Count total variables
Get-Content .env.local | Measure-Object -Line

# List all variable names (without values)
Get-Content .env.local | Select-String -Pattern "^[A-Z_]+=" | ForEach-Object { $_.Line.Split('=')[0] }
```

### Verify Required Variables:
```powershell
$required = @(
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "OPENAI_API_KEY",
    "GEMINI_API_KEY",
    "NEXT_PUBLIC_SENTRY_DSN",
    "NEXT_PUBLIC_POSTHOG_KEY",
    "NEXT_PUBLIC_POSTHOG_HOST",
    "REDIS_URL"
)

$envContent = Get-Content .env.local
$missing = @()

foreach ($var in $required) {
    $found = $envContent | Select-String -Pattern "^$var="
    if (-not $found) {
        $missing += $var
        Write-Host "❌ Missing: $var" -ForegroundColor Red
    } else {
        Write-Host "✅ Found: $var" -ForegroundColor Green
    }
}

if ($missing.Count -eq 0) {
    Write-Host "`n✅ All required variables are present!" -ForegroundColor Green
} else {
    Write-Host "`n⚠️  Missing $($missing.Count) variable(s)" -ForegroundColor Yellow
}
```

---

## 🚨 Critical Missing Variables

Based on the Redis implementation merge, you **MUST** add:

1. **REDIS_URL** (or REDIS_HOST + REDIS_PORT + REDIS_PASSWORD)
   - Required for: Caching, Rate Limiting, Distributed Locking, Request Deduplication
   - Without this, Redis features will fail gracefully but won't work

2. **NEXT_PUBLIC_POSTHOG_KEY** and **NEXT_PUBLIC_POSTHOG_HOST**
   - Required for: Analytics tracking
   - Already documented in VERCEL_ENV_SETUP.md

---

## 📝 Notes

- `.env.local` is for **local development only**
- For **Vercel production**, add these in Vercel Dashboard → Settings → Environment Variables
- Never commit `.env.local` to Git (should be in `.gitignore`)
- Use `.env.example` as a template (without actual values)

---

## 🔗 Related Documentation

- `VERCEL_ENV_SETUP.md` - PostHog setup instructions
- `REDIS_IMPLEMENTATION_SUMMARY.md` - Redis configuration details
- `QUICK_START_POSTHOG.md` - Quick PostHog setup guide
