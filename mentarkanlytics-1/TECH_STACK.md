# Mentark Analytics - Complete Tech Stack Documentation

## 📋 Overview
**Project Name:** Mentark Analytics  
**Version:** 0.1.0  
**Framework:** Next.js 16.1.3 (App Router)  
**Language:** TypeScript 5.9.3  
**Node Version:** >=20.9.0 <25.0.0  
**Package Manager:** npm >=9.0.0

---

## 🎯 Core Framework & Runtime

### Frontend Framework
- **Next.js** `^16.1.3`
  - App Router architecture
  - Server-side rendering (SSR)
  - API Routes
  - Standalone output for Docker optimization
  - Webpack build worker enabled
  - Static page generation timeout: 300s
  - React Strict Mode enabled

### React Ecosystem
- **React** `^18.2.0`
- **React DOM** `^18.2.0`
- **TypeScript** `5.9.3`
  - Strict mode enabled
  - ES2017 target
  - Module resolution: bundler
  - Path aliases: `@/*` → `./src/*`

### Build Tools
- **Webpack** (via Next.js)
- **Turbopack** (disabled in config)
- **PostCSS** `^4` with Tailwind CSS plugin
- **ESLint** `^9` with Next.js config

---

## 🎨 UI & Styling

### CSS Framework
- **Tailwind CSS** `^4`
  - PostCSS integration
  - Utility-first CSS
  - Custom color variables (CSS variables)
  - Responsive design utilities

### UI Components & Icons
- **Lucide React** `^0.561.0`
  - Icon library (ArrowLeft, Sparkles, Clock, etc.)
- **Framer Motion** `^12.23.26`
  - Animation library
  - Page transitions
  - Component animations
  - AnimatePresence for route transitions

### Utility Libraries
- **clsx** `^2.1.1`
  - Conditional class names
  - Class name utilities

---

## 📊 Data Visualization

### Charting Library
- **Recharts** `^3.5.1`
  - Radar charts (RadarChart, PolarGrid, PolarAngleAxis)
  - Bar charts (BarChart, Bar, XAxis, YAxis)
  - Pie charts (PieChart, Pie, Cell)
  - Gauge charts (custom implementation)
  - Responsive containers
  - Tooltips and legends

### Export Capabilities
- **jsPDF** `^4.0.0`
  - PDF generation
  - Report exports
- **html2canvas** `^1.4.1`
  - Screenshot generation
  - PNG export functionality

---

## 🗄️ Database & Storage

### Primary Database
- **Supabase** (PostgreSQL)
  - Client: `@supabase/supabase-js` `^2.87.3`
  - PostgreSQL 15 backend
  - Real-time subscriptions
  - Row Level Security (RLS)
  - Admin client for server-side operations
  - Service role key for backend access
  - Anonymous key for client-side access

### Caching & Session Management
- **Redis** `^5.10.0`
  - Session storage
  - Caching layer
  - Signal caching
  - Connection pooling
  - Retry logic with exponential backoff
  - Health checks
  - TTL management

### Database Schema
- Users table (UUID primary key)
- Diagnostic sessions
- Analytics data
- Career paths
- User profiles
- Multi-attempt tracking

---

## 🔐 Authentication & User Management

### Authentication Provider
- **Firebase Authentication** `^12.8.0`
  - Email/Password authentication
  - Google Sign-In
  - Phone OTP (with reCAPTCHA)
  - Email verification
  - Password reset
  - Session management
  - Auth state persistence

### State Management
- **Zustand** `^5.0.9`
  - Lightweight state management
  - Auth store
  - User state management

---

## 🤖 AI & Machine Learning

### AI Providers
- **OpenAI API**
  - GPT models for AI insights
  - Career path generation
  - Personalized recommendations
  - Language processing
- **Google Gemini API**
  - Fallback AI provider
  - Alternative model support
- **Perplexity API**
  - Fact-checking
  - Research capabilities
  - Optional integration

### AI Features
- AI-powered insights generation
- Career path recommendations
- Personalized simulations
- Category discovery
- Signal analysis
- Academic analysis

---

## 💳 Payment Processing

### Payment Gateway
- **Razorpay** `^2.9.6`
  - Payment order creation
  - Payment verification
  - Webhook handling
  - Secure payment processing
  - Indian payment gateway integration

---

## 📈 Analytics & Monitoring

### Error Tracking
- **Sentry** `@sentry/nextjs` `^10.32.1`
  - Error tracking and monitoring
  - Performance monitoring
  - Source map upload
  - Client and server instrumentation
  - Tunnel route: `/monitoring`
  - Automatic Vercel Cron Monitor instrumentation
  - Tree-shaking for bundle optimization

### Product Analytics
- **PostHog** `posthog-js` `^1.332.0`
  - User behavior tracking
  - Event analytics
  - Funnel analysis
  - Feature flags
  - Session recordings

---

## 🌐 Deployment & Infrastructure

### Hosting Platform
- **Vercel**
  - Production deployment
  - Edge functions
  - Serverless functions
  - Automatic deployments from Git
  - Environment variable management
  - Build optimization
  - CDN distribution

### Containerization (Optional)
- **Docker**
  - Dockerfile for container builds
  - docker-compose.yml for local development
  - Standalone Next.js output

### Build Configuration
- **Vercel Configuration** (`vercel.json`)
  - Framework: Next.js
  - Build command: `npm run build`
  - Install command: `npm install`
  - Output directory: `.next`
  - Function timeouts (60s for export-report)
  - Memory allocation (2048MB for export-report)
  - Custom rewrites (404, 500 error pages)

---

## 🔧 Development Tools

### Testing Framework
- **Jest** `^29.7.0`
  - Unit testing
  - Integration testing
  - Test environment: jsdom
  - Coverage thresholds (50% minimum)
  - TypeScript support

### Development Utilities
- **tsx** `^4.7.1`
  - TypeScript execution
  - Script running
- **ESLint** `^9`
  - Code linting
  - Next.js ESLint config
- **TypeScript** `5.9.3`
  - Type checking
  - Build-time type validation

---

## 📦 Additional Libraries

### Data & Utilities
- **uuid** `^13.0.0`
  - Unique ID generation
  - Session IDs
  - User IDs
- **country-state-city** `^3.2.1`
  - Geographic data
  - Location utilities
- **indian-colleges** `^1.1.1`
  - Indian college database
  - College search functionality

### PDF & Document Generation
- **Puppeteer Core** `^24.34.0`
  - Headless browser automation
  - PDF generation
- **@sparticuz/chromium** `^143.0.0`
  - Chromium binary for serverless
  - PDF rendering

---

## 🏗️ Architecture Patterns

### Application Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── diagnostic/        # Diagnostic pages
│   ├── graduate-analytics/ # Graduate analytics
│   └── possibility/       # Possibility analysis
├── components/            # React components
├── lib/                   # Core libraries
│   ├── ai/               # AI integrations
│   ├── analytics/        # Analytics logic
│   ├── redis/           # Redis utilities
│   ├── supabase/        # Supabase client
│   ├── firebase/        # Firebase auth
│   └── utils/           # Utility functions
└── store/                # State management
```

### Key Patterns
- **Server Components** (Next.js App Router)
- **Client Components** (React hooks, interactivity)
- **API Routes** (Serverless functions)
- **Middleware** (Request interception)
- **TypeScript** (Type safety throughout)

---

## 🔌 API Integrations

### External APIs
- **OpenAI API** - AI insights
- **Google Gemini API** - AI fallback
- **Perplexity API** - Research & fact-checking
- **Razorpay API** - Payment processing
- **Supabase API** - Database operations
- **Firebase API** - Authentication
- **Redis API** - Caching operations

### Internal APIs
- `/api/diagnostics/*` - Diagnostic endpoints
- `/api/analytics/*` - Analytics endpoints
- `/api/career-paths/*` - Career path generation
- `/api/career-stimulation/*` - Career stimulation
- `/api/ai/*` - AI-powered endpoints
- `/api/payments/*` - Payment processing
- `/api/profile/*` - User profile management

---

## 🔐 Environment Variables

### Required Variables
```bash
# Database
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY

# AI Services
OPENAI_API_KEY
GEMINI_API_KEY
PERPLEXITY_API_KEY (optional)

# Payment
NEXT_PUBLIC_RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET

# Monitoring
NEXT_PUBLIC_SENTRY_DSN
NEXT_PUBLIC_POSTHOG_KEY
NEXT_PUBLIC_POSTHOG_HOST

# Redis
REDIS_URL (or REDIS_HOST, REDIS_PORT, REDIS_PASSWORD)

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
# ... (other Firebase config)
```

---

## 📊 Performance Optimizations

### Build Optimizations
- Standalone output for Docker
- Webpack build worker
- Tree-shaking (Sentry)
- Code splitting (Next.js automatic)
- Static page generation (138 pages)
- Dynamic imports for heavy components

### Runtime Optimizations
- Redis caching layer
- Signal caching
- Session storage optimization
- Lazy loading components
- Image optimization (Next.js Image)
- Font optimization

---

## 🧪 Testing Infrastructure

### Test Setup
- Jest with jsdom environment
- TypeScript test support
- Coverage thresholds: 50%
- Test scripts in package.json
- API key testing utilities
- Database verification scripts

---

## 📝 Code Quality

### Type Safety
- TypeScript strict mode
- Type definitions for all major libraries
- Custom type definitions
- Interface definitions for data structures

### Code Standards
- ESLint configuration
- Next.js best practices
- React best practices
- Component composition patterns

---

## 🚀 Deployment Pipeline

### Git Integration
- GitHub repository
- Automatic Vercel deployments
- Branch-based deployments
- Production deployments from master

### Build Process
1. Install dependencies (`npm install`)
2. Type checking (TypeScript)
3. Linting (ESLint)
4. Build (`npm run build`)
5. Deploy to Vercel
6. Environment variable injection
7. Function deployment

---

## 📈 Monitoring & Observability

### Error Tracking
- Sentry for error monitoring
- Performance monitoring
- Source map uploads
- User context tracking

### Analytics
- PostHog for product analytics
- User behavior tracking
- Funnel analysis
- Custom event tracking

### Health Checks
- Redis health monitoring
- Database connection checks
- API endpoint health
- Build verification scripts

---

## 🔄 Version Control

### Git
- Repository: `mentarkai-glitch/mentarkanlytics`
- Branch strategy: master for production
- Commit conventions
- Deployment automation

---

## 📚 Documentation

### Code Documentation
- TypeScript JSDoc comments
- README files in key directories
- Environment variable checklists
- Deployment guides
- API documentation (inline)

---

## 🎯 Key Features Enabled

1. **Multi-attempt Diagnostic Tracking**
2. **AI-Powered Career Recommendations**
3. **Real-time Analytics Dashboard**
4. **PDF/PNG Export Functionality**
5. **Payment Integration**
6. **User Authentication (Email, Google, Phone)**
7. **Session Management with Redis**
8. **Error Tracking & Monitoring**
9. **Product Analytics**
10. **Responsive Design**

---

## 📦 Package Summary

### Production Dependencies: 22 packages
### Development Dependencies: 9 packages
### Total: 31 packages

---

## 🔗 Key URLs

- **Production:** https://mentarkanlytics-nu.vercel.app
- **GitHub:** https://github.com/mentarkai-glitch/mentarkanlytics
- **Vercel Dashboard:** https://vercel.com/ravi-chavans-projects-fa0019b6/mentarkanlytics

---

*Last Updated: Based on codebase analysis*  
*Tech Stack Version: 0.1.0*
