# Vercel Deployment Guide

## Environment Variables to Add in Vercel

Go to your Vercel project settings → Environment Variables and add the following:

### Required Firebase Variables

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Optional Firebase Variables

```
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### Important Notes

1. **Set for all environments**: Make sure to add these variables for:
   - Production
   - Preview
   - Development

2. **After adding variables**: You need to redeploy for changes to take effect

3. **Verify values**: Double-check that all values match your `.env.local` file

## Deployment Steps

### Option 1: Deploy via Git Push (Recommended)

```bash
# Commit all changes
git add .
git commit -m "Ready for deployment with Firebase auth"

# Push to your main branch
git push origin master
# or
git push origin main
```

Vercel will automatically detect the push and deploy.

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI if not installed
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Option 3: Deploy via Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Select your project
3. Click "Deployments" tab
4. Click "Redeploy" on the latest deployment
5. Or connect your Git repository if not connected

## Post-Deployment Checklist

- [ ] Verify environment variables are set in Vercel
- [ ] Check deployment logs for any errors
- [ ] Test Firebase authentication on production
- [ ] Test login/signup flows
- [ ] Test Google sign-in
- [ ] Test phone OTP (if configured)
- [ ] Verify protected routes work correctly
- [ ] Check that user menu appears when logged in

## Troubleshooting

### Firebase Not Working
- Verify all environment variables are set correctly
- Check that variables start with `NEXT_PUBLIC_` for client-side access
- Ensure variables are set for the correct environment (Production/Preview/Development)

### Build Fails
- Check build logs in Vercel dashboard
- Verify all dependencies are in package.json
- Check for TypeScript errors

### Auth Modal Not Showing
- Check browser console for errors
- Verify Firebase config is loaded
- Check that AuthProvider is in layout.tsx
