# 🚀 Mentark Analytics

**AI-Powered Career Diagnostics & Path Simulation Platform**

Mentark Analytics helps students discover personalized career paths through comprehensive diagnostics, AI-powered insights, and interactive career simulations.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Development](#development)
- [Deployment](#deployment)
- [Architecture](#architecture)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Contributing](#contributing)

---

## ✨ Features

### 🎯 Diagnostic Assessments
- **JEE Diagnostics**: 11th, 12th, and Repeater assessments
- **NEET Diagnostics**: 11th, 12th, and Repeater assessments
- AI-powered insights and rank predictions
- Comprehensive analytics and recommendations

### 🎓 Graduate Analytics
- **BA Degrees**: Sociology, Psychology, Political Science, General, JMC
- **B.Sc Degrees**: Computer Science, Biotechnology, Mathematics, Physics, Chemistry, Biology
- **Engineering**: CSE, ECE, EE, ME (Years 1-4)
- **Commerce**: BBA, B.Com
- **Other**: BCA, B.Pharm

### 🧠 Career Stimulation
- Personalized career path generation
- Interactive path simulations
- AI-powered recommendations
- Multi-model AI (OpenAI, Gemini, Perplexity)

### 💳 Payment Integration
- Razorpay integration
- Secure payment processing
- Order verification

### 📊 Analytics & Monitoring
- PostHog for user analytics
- Sentry for error tracking
- Redis caching for performance

---

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI**: React 18, Tailwind CSS 4
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js 20+
- **API**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Caching**: Redis
- **AI**: OpenAI, Google Gemini, Perplexity

### Infrastructure
- **Hosting**: Vercel
- **Database**: Supabase
- **Monitoring**: Sentry, PostHog
- **Payments**: Razorpay

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: >=20.9.0 <25.0.0
- **npm**: >=9.0.0
- **Supabase Account**: For database
- **API Keys**: OpenAI, Gemini, Perplexity

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mentarkanlytics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and add your actual API keys and configuration.

4. **Set up Supabase**
   - Create a new Supabase project
   - Run all migrations from `database/migrations/`
   - Get your Supabase URL and keys from Settings → API

5. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Environment Variables

See [`.env.example`](.env.example) for all required and optional environment variables.

### Required Variables

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Supabase Dashboard → Settings → API |
| `OPENAI_API_KEY` | OpenAI API key | https://platform.openai.com/api-keys |
| `GEMINI_API_KEY` | Google Gemini API key | https://makersuite.google.com/app/apikey |
| `PERPLEXITY_API_KEY` | Perplexity API key | https://www.perplexity.ai/settings/api |

### Optional Variables

- **Payment**: Razorpay keys (if using payments)
- **Analytics**: PostHog keys (for user analytics)
- **Monitoring**: Sentry DSN (for error tracking)
- **Caching**: Redis URL (for performance)

---

## 💻 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Test API keys
npm run test:api-keys

# Verify setup
npm run verify:setup
```

### Project Structure

```
mentarkanlytics/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── diagnostic/        # Diagnostic pages (JEE/NEET)
│   │   ├── graduate-analytics/ # Graduate analytics pages
│   │   └── page.tsx           # Homepage
│   ├── components/             # React components
│   ├── lib/                    # Utilities and libraries
│   │   ├── ai/                # AI integration
│   │   ├── analytics/         # Analytics engines
│   │   ├── db/                # Database utilities
│   │   ├── orchestration/     # Career stimulation engine
│   │   └── utils/             # General utilities
│   └── types/                  # TypeScript types
├── database/
│   └── migrations/             # Database migrations
├── public/                      # Static assets
└── tests/
    └── e2e/                    # E2E tests
```

### Code Style

- **TypeScript**: Strict mode enabled
- **ESLint**: Next.js recommended config
- **Formatting**: Prettier (via ESLint)

---

## 🚢 Deployment

### Vercel Deployment

1. **Connect repository to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Import your Git repository

2. **Configure environment variables**
   - Go to Project Settings → Environment Variables
   - Add all required variables from `.env.example`
   - Set for Production, Preview, and Development environments

3. **Deploy**
   ```bash
   npx vercel --prod
   ```

### Database Migrations

Before deploying, ensure all migrations are run:

```bash
# Run migrations via Supabase CLI or SQL Editor
# All migrations are in database/migrations/
```

### Post-Deployment Checklist

- [ ] Verify environment variables are set
- [ ] Test diagnostic flows
- [ ] Test graduate analytics flows
- [ ] Verify payment integration (test mode)
- [ ] Check Sentry error tracking
- [ ] Verify PostHog analytics
- [ ] Test API routes

---

## 🏗 Architecture

### Frontend Architecture

- **Pages**: Next.js App Router with Server Components
- **State Management**: React hooks + Zustand (where needed)
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for smooth transitions

### Backend Architecture

- **API Routes**: Next.js API Routes (Serverless Functions)
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Caching**: Redis for performance optimization
- **AI Integration**: Multi-model AI gateway with fallback

### Career Stimulation Engine

1. **User Responses** → Stored in `user_responses` table
2. **Signal Aggregation** → PostgreSQL functions compute signals
3. **Index Computation** → Psychological & academic indices
4. **Cognitive Map** → Built from signals and indices
5. **Orchestration** → AI-powered path generation
6. **Results** → Stored in `user_career_results_history`

---

## 📚 API Documentation

### Diagnostic APIs

- `GET /api/diagnostics/questions` - Get diagnostic questions
- `POST /api/diagnostics/generate-insights` - Generate AI insights

### Graduate Analytics APIs

- `GET /api/analytics/{degree}` - Get analytics for a degree
- `GET /api/career-stimulation/questions` - Get career stimulation questions
- `POST /api/career-stimulation/execute` - Execute career stimulation

### Profile APIs

- `POST /api/profile/create` - Create user profile
- `GET /api/profile/get` - Get user profile

### Payment APIs

- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment

See individual API route files for detailed documentation.

---

## 🧪 Testing

### E2E Tests

```bash
# Run all E2E tests
npm run test:e2e

# Run specific test
npx playwright test tests/e2e/jmc-y3-e2e.spec.ts

# Run with UI
npm run test:e2e:ui
```

### Test Coverage

- ✅ BBA flow (Y1, Y2, Y3)
- ✅ JMC questions API
- ✅ JMC E2E flow (in progress)
- ⚠️ More coverage needed

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## 📄 License

[Add your license here]

---

## 🆘 Support

- **Documentation**: See `/docs` folder
- **Issues**: [GitHub Issues](link-to-issues)
- **Email**: [your-email@example.com]

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for the database platform
- OpenAI, Google, Perplexity for AI capabilities

---

**Built with ❤️ by the Mentark Team**
