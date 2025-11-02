# JobAgent AI - Automated Job Application System

## Overview

JobAgent AI is an AI-powered job application automation platform that helps users discover, track, and automatically apply to job opportunities across multiple platforms (LinkedIn, Indeed, Greenhouse, Workday). The system uses Google's Gemini AI to generate customized resumes and cover letters, scrapes job listings, calculates match scores, and manages application campaigns with scheduled automation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and API caching

**UI Component System:**
- shadcn/ui components built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Design system based on "New York" variant with neutral color scheme
- Custom CSS variables for theme switching (light/dark mode)
- Typography: Inter font for UI, JetBrains Mono for code/technical details

**State Management:**
- Server state via React Query with infinite stale time (cache-first strategy)
- Local UI state with React hooks
- No global client state management library (relies on server state and URL state)

**Key Design Decisions:**
- Component-first architecture with reusable UI primitives
- Professional productivity-focused design inspired by Linear and modern job platforms
- Responsive layouts with mobile-first breakpoints
- Accessibility built-in through Radix UI components

### Backend Architecture

**Framework:**
- Express.js server with TypeScript
- ESM module system (not CommonJS)
- Custom middleware for request logging and JSON body parsing

**API Design:**
- RESTful API endpoints under `/api` prefix
- JSON request/response format
- Error handling with appropriate HTTP status codes
- Request/response logging for debugging

**Core Services:**

1. **Job Scheduler Service** (`scheduler.ts`)
   - Cron-based scheduling (runs every 6 hours)
   - Orchestrates scraping and auto-apply workflows
   - Manages scraping logs for audit trail

2. **Job Scraper Service** (`jobScraper.ts`)
   - Web scraping with Puppeteer (headless browser automation)
   - Cheerio for HTML parsing where possible
   - Platform-specific scrapers for Indeed, LinkedIn, Greenhouse, Workday
   - Match score calculation based on keyword matching
   - Deduplication via external job IDs

3. **Auto-Apply Service** (`autoApply.ts`)
   - Puppeteer-based form automation
   - Platform-specific application logic
   - Integration with Gemini AI for content generation
   - Error handling and retry logic

4. **Gemini AI Service** (`geminiService.ts`)
   - Google Generative AI integration for content generation
   - Cover letter generation based on user profile and job details
   - Resume summary customization
   - Prompt engineering for professional output

**Storage Layer:**
- Interface-based storage abstraction (`IStorage`)
- Separates business logic from data access
- Supports future database implementation swapping

### Data Storage

**ORM & Database:**
- Drizzle ORM for type-safe database queries
- PostgreSQL as the production database (via Neon serverless)
- WebSocket-based connection pooling for serverless environments
- Schema-first approach with Zod validation integration

**Database Schema:**

1. **user_profile** - Single user profile with preferences
   - Personal information (name, email, location)
   - Resume data (summary, skills, target roles)
   - Application settings (max applications per day)
   - API keys (Gemini)

2. **campaigns** - Job search campaigns
   - Target roles and keywords
   - Location preferences
   - Platform selections
   - Active/inactive status

3. **jobs** - Discovered job listings
   - Job details (title, company, location, salary)
   - Platform and external ID for deduplication
   - Match score (0-100)
   - Scraped content (description, requirements)

4. **applications** - Application tracking
   - Links to jobs and campaigns
   - Application status lifecycle
   - Custom generated content (resume, cover letter)
   - Error tracking and timestamps

5. **scraping_logs** - Audit trail for scraping runs
   - Execution status and statistics
   - Error messages for debugging

**Key Design Decisions:**
- UUID primary keys for distributed system compatibility
- Array columns for multi-value fields (skills, tags, platforms)
- Timestamps for created/updated tracking
- Nullable foreign keys for optional relationships
- JSONB for flexible application metadata storage

### Development Workflow

**Environment Setup:**
- TypeScript with strict mode enabled
- Path aliases for clean imports (`@/`, `@shared/`, `@assets/`)
- Hot module replacement in development via Vite
- Separate client/server build processes

**Build & Deployment:**
- Frontend: Vite builds to `dist/public`
- Backend: esbuild bundles server to `dist/index.js`
- Production mode serves static files from Express
- Database migrations via Drizzle Kit

## External Dependencies

### Third-Party Services

1. **Google Gemini AI** (via `@google/genai`)
   - Purpose: Generate personalized cover letters and resume content
   - API Key: Stored in user profile
   - Model: gemini-2.5-flash for content generation

2. **Neon Database** (via `@neondatabase/serverless`)
   - Purpose: Serverless PostgreSQL hosting
   - Connection: WebSocket-based pooling
   - Environment: DATABASE_URL required

### Key NPM Packages

**Frontend:**
- `@tanstack/react-query` - Server state management
- `@radix-ui/*` - Headless UI component primitives
- `react-hook-form` + `@hookform/resolvers` - Form handling with Zod validation
- `wouter` - Lightweight routing
- `class-variance-authority` + `clsx` - Component variant styling
- `lucide-react` - Icon system

**Backend:**
- `puppeteer` - Browser automation for scraping and auto-apply
- `cheerio` - Fast HTML parsing for scraping
- `axios` - HTTP client for API requests
- `node-cron` - Scheduled task execution
- `drizzle-orm` - Type-safe database queries
- `zod` - Runtime type validation

**Development:**
- `vite` - Frontend build tool
- `esbuild` - Backend bundler
- `tsx` - TypeScript execution for development
- `drizzle-kit` - Database migration tooling
- Replit-specific plugins for development environment integration

### Platform Integrations

The system scrapes and applies to jobs from:
- **Indeed** - General job board
- **LinkedIn** - Professional networking platform
- **Greenhouse** - ATS (Applicant Tracking System)
- **Workday** - Enterprise HR platform

Each platform requires specific scraping and application logic due to varying HTML structures and form workflows.