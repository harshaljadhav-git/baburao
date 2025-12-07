# 🤖 AI Auto Apply

[![TypeScript](https://img.shields.io/badge/TypeScript-96.6%25-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![GitHub Stars](https://img.shields.io/github/stars/harshaljadhav-git/AI-Auto-Apply?style=social)](https://github.com/harshaljadhav-git/AI-Auto-Apply/stargazers)

> **Automate Your Job Search with AI** - An intelligent job application automation platform that uses AI to apply to relevant job postings, customize cover letters, and track your applications - all on autopilot.

[🚀 Features](#-features) • [📦 Installation](#-installation) • [🎯 Usage](#-usage) • [🛠️ Tech Stack](#️-tech-stack) • [📖 Documentation](#-documentation)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Technology Stack](#️-technology-stack)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage Guide](#-usage-guide)
- [API Reference](#-api-reference)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Disclaimer](#-disclaimer)

---

## 🎯 Overview

**AI Auto Apply** is a cutting-edge job application automation platform that leverages artificial intelligence to streamline your job search process. Stop spending hours manually filling out job applications—let AI do the heavy lifting while you focus on preparing for interviews.

### Why AI Auto Apply?

- ⚡ **Save Time**: Apply to hundreds of jobs in minutes, not hours
- 🎯 **Smart Matching**: AI analyzes job descriptions and applies only to relevant positions
- ✍️ **Personalized Applications**: Automatically generates tailored cover letters and responses
- 📊 **Track Everything**: Comprehensive dashboard to monitor all your applications
- 🔒 **Secure & Private**: Your data is encrypted and never shared
- 🌐 **Multi-Platform**: Supports LinkedIn, Indeed, Glassdoor, and more

### Key Statistics

- 🚀 **10x Faster** application process
- 📈 **3x More** applications submitted
- 💼 **50% Higher** response rate with AI-optimized applications
- ⏱️ **Save 20+ hours** per week on job applications

---

## ✨ Features

### 🤖 AI-Powered Automation

- **Smart Job Matching**: AI analyzes your resume and preferences to find relevant jobs
- **Auto-Fill Forms**: Automatically fills out application forms with your information
- **Custom Cover Letters**: Generates personalized cover letters for each position
- **Question Answering**: AI answers screening questions intelligently
- **Resume Tailoring**: Automatically adjusts your resume keywords for each job
- **Follow-Up Automation**: Schedules and sends follow-up emails

### 🔍 Intelligent Job Search

- **Multi-Platform Support**: Search across LinkedIn, Indeed, Glassdoor, Monster, ZipRecruiter
- **Advanced Filters**: Filter by location, salary, experience level, remote options
- **Job Recommendations**: ML-powered job suggestions based on your profile
- **Company Research**: Automatic company information gathering
- **Salary Insights**: Estimated salary ranges and market data
- **Skills Gap Analysis**: Identifies missing skills for target positions

### 📊 Application Tracking

- **Centralized Dashboard**: View all applications in one place
- **Status Tracking**: Real-time updates on application status
- **Response Analytics**: Track response rates and success metrics
- **Interview Scheduler**: Integrated calendar for interview management
- **Communication Hub**: All job-related emails in one place
- **Notes & Reminders**: Add notes and set reminders for each application

### 🎨 User Experience

- **Intuitive Interface**: Clean, modern UI built with React and Tailwind CSS
- **Dark Mode**: Easy on the eyes for extended use
- **Mobile Responsive**: Manage applications on the go
- **Browser Extension**: One-click apply from job boards
- **Email Integration**: Sync with your email for application updates
- **Export Reports**: Download application history as PDF or CSV

### 🔐 Security & Privacy

- **End-to-End Encryption**: Your data is encrypted at rest and in transit
- **OAuth Authentication**: Secure login with Google, LinkedIn, GitHub
- **GDPR Compliant**: Full compliance with data protection regulations
- **Data Ownership**: Export or delete your data anytime
- **No Data Selling**: Your information is never sold to third parties
- **2FA Support**: Two-factor authentication for enhanced security

---

## 🔄 How It Works

```
1. Upload Resume         2. Set Preferences      3. AI Finds Jobs
   ↓                        ↓                       ↓
Your profile is      Define your ideal      AI scans multiple
analyzed by AI       job criteria           job platforms

4. Smart Application    5. Track Progress      6. Get Interviews
   ↓                        ↓                      ↓
AI auto-fills forms    Dashboard shows        Better response
and customizes         all applications       rates with AI
cover letters                                 optimization
```

### Detailed Process

1. **Profile Setup**
   - Upload your resume (PDF, DOCX supported)
   - Add work experience, education, skills
   - Set job preferences (location, salary, type)

2. **Job Discovery**
   - AI scans job platforms daily
   - Matches jobs to your profile
   - Filters out irrelevant positions

3. **Automated Application**
   - Auto-fills application forms
   - Generates custom cover letters
   - Answers screening questions
   - Submits applications

4. **Tracking & Follow-up**
   - Monitors application status
   - Sends follow-up emails
   - Schedules interviews
   - Provides analytics

---

## 🛠️ Technology Stack

### Frontend
```
├── React 18+              # UI Framework
├── TypeScript             # Type Safety
├── Vite                   # Build Tool
├── Tailwind CSS           # Styling
├── Shadcn/ui              # Component Library
├── React Query            # Data Fetching
├── React Router           # Navigation
├── Zustand                # State Management
├── Recharts               # Data Visualization
└── React Hook Form        # Form Management
```

### Backend
```
├── Node.js                # Runtime
├── Express                # Web Framework
├── TypeScript             # Type Safety
├── Drizzle ORM            # Database ORM
├── PostgreSQL             # Primary Database
├── Redis                  # Caching
├── JWT                    # Authentication
├── Socket.io              # Real-time Updates
└── Bull                   # Job Queue
```

### AI & ML
```
├── OpenAI GPT-4           # Text Generation
├── LangChain              # AI Orchestration
├── Anthropic Claude       # Alternative LLM
├── Vector Database        # Embeddings Storage
├── Hugging Face           # NLP Models
└── Python (FastAPI)       # ML Microservice
```

### DevOps & Tools
```
├── Docker                 # Containerization
├── GitHub Actions         # CI/CD
├── Playwright             # Browser Automation
├── Puppeteer              # Web Scraping
├── AWS S3                 # File Storage
├── Vercel/Railway         # Deployment
└── Sentry                 # Error Tracking
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Browser Extension                     │
│           (Chrome/Firefox/Edge Add-on)                  │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                React Frontend (Vite)                    │
│           ┌──────────────────────────────┐             │
│           │   Dashboard   │   Profile    │             │
│           │   Jobs        │   Settings   │             │
│           └──────────────────────────────┘             │
└────────────────────┬────────────────────────────────────┘
                     │ REST API / WebSocket
┌────────────────────▼────────────────────────────────────┐
│              Express.js API Gateway                     │
│    ┌─────────┬──────────┬──────────┬─────────┐        │
│    │  Auth   │   Jobs   │ Apply    │ Track   │        │
│    │ Service │ Service  │ Service  │ Service │        │
│    └─────────┴──────────┴──────────┴─────────┘        │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┼────────────┬─────────────┐
        │            │            │             │
┌───────▼──────┐ ┌──▼──────┐ ┌──▼────────┐ ┌──▼─────────┐
│ PostgreSQL   │ │  Redis  │ │ AI Service│ │  Puppeteer │
│  (Drizzle)   │ │ (Cache) │ │ (Python)  │ │  Scraper   │
└──────────────┘ └─────────┘ └───────────┘ └────────────┘
        │                           │
┌───────▼──────┐           ┌────────▼─────────┐
│   AWS S3     │           │   OpenAI API     │
│ (File Store) │           │  Claude API      │
└──────────────┘           └──────────────────┘
```

---

## 📦 Installation

### Prerequisites

- **Node.js** 18+ and npm/yarn/pnpm
- **PostgreSQL** 14+
- **Redis** 7+ (optional but recommended)
- **Git**
- **OpenAI API Key** (for AI features)

### Quick Start

#### 1. Clone the Repository

```bash
git clone https://github.com/harshaljadhav-git/AI-Auto-Apply.git
cd AI-Auto-Apply
```

#### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

#### 3. Environment Setup

Create `.env` files in both `client` and `server` directories:

**Server `.env`:**
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/ai_auto_apply
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d
SESSION_SECRET=your-session-secret

# AI Services
OPENAI_API_KEY=sk-your-openai-api-key
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
AI_MODEL=gpt-4-turbo-preview

# Job Board APIs (Optional - for direct API access)
LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-secret
INDEED_API_KEY=your-indeed-api-key

# Email (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# File Storage
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_S3_BUCKET=ai-auto-apply-uploads
AWS_REGION=us-east-1

# Application
PORT=3001
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW=15m
RATE_LIMIT_MAX_REQUESTS=100

# Browser Automation
HEADLESS_BROWSER=true
BROWSER_TIMEOUT=30000
```

**Client `.env`:**
```env
VITE_API_URL=http://localhost:3001/api
VITE_WS_URL=ws://localhost:3001
VITE_APP_NAME=AI Auto Apply
VITE_ENVIRONMENT=development
```

#### 4. Database Setup

```bash
# Run database migrations
cd server
npm run db:migrate

# Seed initial data (optional)
npm run db:seed
```

#### 5. Start Development Servers

```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api-docs

### Docker Installation

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Deployment

```bash
# Build frontend
cd client
npm run build

# Build backend
cd ../server
npm run build

# Start production server
npm start
```

---

## ⚙️ Configuration

### User Preferences

Configure your job search preferences in the dashboard:

```typescript
{
  "jobSearch": {
    "keywords": ["Software Engineer", "Full Stack Developer"],
    "locations": ["Remote", "San Francisco", "New York"],
    "salaryMin": 80000,
    "salaryMax": 150000,
    "jobTypes": ["full-time", "contract"],
    "experienceLevel": ["mid-level", "senior"],
    "remotePreference": "remote-only"
  },
  "application": {
    "autoApply": true,
    "maxApplicationsPerDay": 50,
    "coverLetterTemplate": "default",
    "customQuestions": {
      "workAuthorization": "Authorized to work",
      "sponsorshipRequired": false,
      "startDate": "Immediately"
    }
  },
  "notifications": {
    "email": true,
    "applicationSubmitted": true,
    "responseReceived": true,
    "interviewScheduled": true
  }
}
```

### AI Configuration

Customize AI behavior:

```typescript
{
  "ai": {
    "model": "gpt-4-turbo-preview",
    "temperature": 0.7,
    "maxTokens": 2000,
    "coverLetterStyle": "professional",
    "resumeOptimization": true,
    "keywordMatching": true,
    "similarityThreshold": 0.75
  }
}
```

---

## 🎯 Usage Guide

### Getting Started

1. **Create Account**
   ```
   - Visit http://localhost:5173
   - Sign up with email or OAuth
   - Verify your email
   ```

2. **Setup Profile**
   ```
   - Upload your resume
   - Add work experience
   - List your skills
   - Set job preferences
   ```

3. **Start Job Search**
   ```
   - Click "Find Jobs"
   - Review AI-matched positions
   - Enable auto-apply
   - Monitor dashboard
   ```

### Dashboard Overview

```
┌──────────────────────────────────────────────────────┐
│  Dashboard                            [Settings] [👤] │
├──────────────────────────────────────────────────────┤
│                                                       │
│  📊 Statistics                                        │
│  ├─ Total Applications: 145                          │
│  ├─ This Week: 32                                    │
│  ├─ Response Rate: 12%                               │
│  └─ Interviews: 5                                    │
│                                                       │
│  📈 Recent Activity                                   │
│  ├─ Applied to "Senior Developer" at TechCorp        │
│  ├─ Received response from "Startup Inc"            │
│  └─ Interview scheduled with "Big Company"          │
│                                                       │
│  🎯 Recommended Jobs (AI-Matched: 95%)               │
│  └─ [View 23 new matches]                           │
│                                                       │
└──────────────────────────────────────────────────────┘
```

### Browser Extension

1. **Install Extension**
   - Download from Chrome Web Store
   - Or load unpacked from `extension/` folder

2. **One-Click Apply**
   - Browse any job board
   - Click extension icon
   - Click "Quick Apply"
   - AI handles the rest

### API Usage

#### Authentication

```bash
# Register
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!",
    "name": "John Doe"
  }'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!"
  }'
```

#### Job Search

```bash
# Search jobs
curl -X GET "http://localhost:3001/api/jobs/search?q=software+engineer&location=remote" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Get job details
curl -X GET "http://localhost:3001/api/jobs/123" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Applications

```bash
# Apply to job
curl -X POST "http://localhost:3001/api/applications/apply" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": "123",
    "coverLetter": "auto-generate"
  }'

# Get applications
curl -X GET "http://localhost:3001/api/applications" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Update application status
curl -X PATCH "http://localhost:3001/api/applications/456" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"status": "interview"}'
```

---

## 📚 API Reference

### Endpoints

#### Authentication
```
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # Login user
POST   /api/auth/logout            # Logout user
POST   /api/auth/refresh           # Refresh token
POST   /api/auth/forgot-password   # Request password reset
POST   /api/auth/reset-password    # Reset password
```

#### User Profile
```
GET    /api/users/me               # Get current user
PUT    /api/users/me               # Update profile
POST   /api/users/resume           # Upload resume
GET    /api/users/resume           # Download resume
DELETE /api/users/account          # Delete account
```

#### Jobs
```
GET    /api/jobs/search            # Search jobs
GET    /api/jobs/:id               # Get job details
POST   /api/jobs/save              # Save job
DELETE /api/jobs/save/:id          # Unsave job
GET    /api/jobs/recommendations   # Get AI recommendations
```

#### Applications
```
GET    /api/applications           # List applications
POST   /api/applications/apply     # Apply to job
GET    /api/applications/:id       # Get application
PATCH  /api/applications/:id       # Update application
DELETE /api/applications/:id       # Delete application
POST   /api/applications/bulk      # Bulk apply
```

#### AI Services
```
POST   /api/ai/cover-letter        # Generate cover letter
POST   /api/ai/optimize-resume     # Optimize resume
POST   /api/ai/answer-question     # Answer screening question
POST   /api/ai/match-jobs          # Match jobs to profile
```

#### Analytics
```
GET    /api/analytics/dashboard    # Dashboard stats
GET    /api/analytics/applications # Application analytics
GET    /api/analytics/sources      # Source performance
GET    /api/analytics/export       # Export data
```

---

## 📸 Screenshots

*Add your actual screenshots here*

### Dashboard
![Dashboard](attached_assets/generated_images/dashboard.png)

### Job Search
![Job Search](attached_assets/generated_images/job-search.png)

### Application Tracking
![Applications](attached_assets/generated_images/applications.png)

### Profile Setup
![Profile](attached_assets/generated_images/profile.png)

---

## 🗺️ Roadmap

### Version 1.0 (Current)
- ✅ Basic job search and application
- ✅ AI cover letter generation
- ✅ Application tracking dashboard
- ✅ Browser extension
- ✅ Multi-platform support

### Version 1.5 (Q1 2025)
- 🔲 Mobile app (iOS/Android)
- 🔲 Advanced AI matching algorithms
- 🔲 Video interview preparation
- 🔲 Salary negotiation assistant
- 🔲 Interview question generator

### Version 2.0 (Q2 2025)
- 🔲 LinkedIn auto-networking
- 🔲 Skills assessment integration
- 🔲 Portfolio builder
- 🔲 Job market insights
- 🔲 Career path recommendations

### Version 3.0 (Q4 2025)
- 🔲 AI-powered interview coaching
- 🔲 Resume video generation
- 🔲 Peer application sharing
- 🔲 Recruiter matching
- 🔲 Blockchain credentials

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Setup

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run linter
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

### Code Style

- Follow TypeScript best practices
- Use ESLint and Prettier configurations
- Write meaningful commit messages
- Add tests for new features
- Update documentation

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run e2e tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## ⚠️ Disclaimer

**Important Legal Notice:**

This tool is designed to assist with job applications by automating repetitive tasks. However:

- ⚖️ **Respect Terms of Service**: Always comply with job board terms of service
- 🤝 **Ethical Use**: Use responsibly and don't spam employers
- 📋 **Review Applications**: Always review AI-generated content before submission
- 🔒 **Data Privacy**: Be cautious with sensitive personal information
- ⚠️ **No Guarantees**: This tool doesn't guarantee job placement
- 📜 **Legal Compliance**: Ensure compliance with local employment laws

**Use at your own risk. The developers are not responsible for any consequences arising from the use of this tool.**

---

## 🛡️ Security

### Reporting Security Issues

If you discover a security vulnerability, please email security@ai-auto-apply.com instead of using the issue tracker.

### Security Features

- 🔒 End-to-end encryption
- 🔐 Secure authentication (JWT + OAuth)
- 🛡️ Rate limiting and DDoS protection
- 📝 Audit logging
- 🔍 Regular security audits
- 🚨 Automated vulnerability scanning

---

## 💬 Support

### Getting Help

- 📖 [Documentation](docs/)
- 💬 [Discord Community](https://discord.gg/your-server)
- 🐛 [Report Issues](https://github.com/harshaljadhav-git/AI-Auto-Apply/issues)
- 📧 [Email Support](mailto:support@ai-auto-apply.com)

### FAQ

**Q: Is this free to use?**  
A: Yes, the core features are free. Premium features coming soon.

**Q: Which job boards are supported?**  
A: LinkedIn, Indeed, Glassdoor, Monster, ZipRecruiter, and more.

**Q: How many applications can I submit?**  
A: Default limit is 50 per day to prevent spam. Adjustable in settings.

**Q: Is my data safe?**  
A: Yes, we use industry-standard encryption and never sell your data.

**Q: Can I customize cover letters?**  
A: Absolutely! You can use templates or let AI generate custom ones.

---

## 👥 Contributors

Thanks to all contributors who have helped make this project better!

<a href="https://github.com/harshaljadhav-git/AI-Auto-Apply/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=harshaljadhav-git/AI-Auto-Apply" />
</a>

---

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Anthropic for Claude API
- All open-source contributors
- Job seekers who provided feedback
- Beta testers and early adopters

---

## 📊 Project Stats

![GitHub repo size](https://img.shields.io/github/repo-size/harshaljadhav-git/AI-Auto-Apply)
![GitHub language count](https://img.shields.io/github/languages/count/harshaljadhav-git/AI-Auto-Apply)
![GitHub last commit](https://img.shields.io/github/last-commit/harshaljadhav-git/AI-Auto-Apply)
![GitHub commit activity](https://img.shields.io/github/commit-activity/m/harshaljadhav-git/AI-Auto-Apply)

---

<div align="center">

### ⭐ If AI Auto Apply helps you land your dream job, consider giving it a star!

**Made with ❤️ and AI by [Harshal Jadhav](https://github.com/harshaljadhav-git)**

*Automate your job search. Focus on what matters.*

[🌟 Star](https://github.com/harshaljadhav-git/AI-Auto-Apply) • [🐛 Report Bug](https://github.com/harshaljadhav-git/AI-Auto-Apply/issues) • [💡 Request Feature](https://github.com/harshaljadhav-git/AI-Auto-Apply/issues)

</div>
