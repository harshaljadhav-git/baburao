# Design Guidelines: AI Job Application Agent

## Design Approach

**Selected Approach:** Design System + Modern SaaS Reference
- **Primary Inspiration:** Linear (clean, efficient productivity UI) + Modern job platforms (LinkedIn, Indeed)
- **Rationale:** This is a utility-focused productivity tool requiring clear information hierarchy, efficient workflows, and professional trust-building design
- **Key Principle:** Professional efficiency - every element serves the user's goal of landing their next job

## Core Design Elements

### A. Typography

**Font Families:**
- Primary: Inter (via Google Fonts) - clean, professional, excellent readability
- Monospace: JetBrains Mono - for status codes, API keys, technical details

**Hierarchy:**
- Hero/Page Titles: text-4xl to text-5xl, font-bold
- Section Headings: text-2xl to text-3xl, font-semibold
- Card/Component Titles: text-lg to text-xl, font-semibold
- Body Text: text-base, font-normal
- Metadata/Secondary: text-sm, font-medium
- Captions/Labels: text-xs, uppercase tracking-wide

### B. Layout System

**Spacing Primitives:**
- Core units: 2, 4, 6, 8, 12, 16
- Common patterns: p-4, p-6, gap-4, space-y-6, m-8
- Section spacing: py-12 to py-16
- Container max-widths: max-w-7xl for main content, max-w-4xl for forms

**Grid System:**
- Dashboard: Sidebar (w-64) + Main content area
- Job listings: Grid with grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Form layouts: Single column max-w-2xl for focused input
- Stats/metrics: grid-cols-2 md:grid-cols-4 for dashboard overview

### C. Component Library

**Navigation:**
- Persistent sidebar with icon + label navigation items
- Top bar with search, notifications, user profile
- Breadcrumbs for deep navigation
- Tab navigation for switching between views (Active Jobs, Applied, Rejected)

**Dashboard Components:**
- **Stats Cards:** Compact cards showing key metrics (Applications Sent, Response Rate, Active Campaigns) with large numbers and trend indicators
- **Job Listing Cards:** Include company logo placeholder, job title, company name, location, salary range, match score, quick action buttons
- **Application Status Timeline:** Visual progress indicator showing application stages
- **Campaign Manager:** Cards with campaign name, target roles, active/paused status, and performance metrics

**Forms:**
- **Profile Setup:** Multi-step form with progress indicator
- **Resume/Cover Letter Editor:** Split-pane with template on left, AI-generated content on right
- **Job Filters:** Collapsible filter panel with checkboxes, range sliders, and multi-select dropdowns
- **Settings:** Organized sections with clear labels and helper text

**Data Display:**
- **Job Table View:** Alternative to cards - sortable columns, row actions, status badges
- **Application History:** Timeline view with date markers and status changes
- **Analytics Dashboard:** Charts showing application trends, response rates, best-performing times

**Interactive Elements:**
- **Action Buttons:** Primary (Apply Now, Save Campaign), Secondary (View Details, Edit), Danger (Delete, Pause)
- **Status Badges:** Pill-shaped with subtle backgrounds (Applied, Under Review, Rejected, Interview Scheduled)
- **Toggle Switches:** For campaign active/paused states
- **Progress Indicators:** Circular for overall progress, linear for multi-step processes

**Modals/Overlays:**
- **Job Detail Modal:** Full job description, company info, AI match analysis, customized cover letter preview
- **Application Confirmation:** Review before submit with editable fields
- **Settings Panel:** Slide-in panel for quick configurations

### D. Animations

**Minimal, Purposeful Motion:**
- Hover states: Subtle scale on cards (hover:scale-[1.02]), underline on links
- Loading states: Skeleton loaders for job cards, spinner for async operations
- Status changes: Smooth badge transitions
- **No scroll animations, parallax, or decorative motion**

## Page-Specific Guidelines

### Dashboard (Landing Page After Login)
**Layout:**
- Full-width hero section (h-auto, not forced viewport) with welcome message and quick stats
- Grid of 4 metric cards immediately below (applications today, this week, response rate, interviews scheduled)
- Two-column layout: Recent applications (left, wider) + Upcoming actions/reminders (right, narrower)
- Active campaigns section with card grid

**Key Features:**
- Quick action bar: "Start New Campaign", "Upload Resume", "Search Jobs"
- Real-time status updates with subtle notifications
- "Recently Viewed Jobs" section with horizontal scroll

### Job Search & Browse
**Layout:**
- Sticky filter sidebar (left, w-64)
- Main content area with view toggle (cards vs. table)
- Sort dropdown and results count at top
- Pagination at bottom

**Card Design:**
- Company logo placeholder (rounded square)
- Job title (large, bold)
- Company name + location (muted)
- Key details in badge format (Remote, Full-time, $120-150k)
- AI match score with visual indicator (circular progress)
- Quick actions: "Quick Apply", "Save", "View Details"

### Application Management
**Layout:**
- Tab navigation: All, Applied, In Review, Interview, Rejected
- Table view with columns: Company, Position, Applied Date, Status, Last Updated, Actions
- Expandable rows for detailed timeline
- Bulk actions toolbar when items selected

### Profile & Settings
**Layout:**
- Sidebar navigation for sections (Personal Info, Resume, Work History, Skills, Preferences, API Keys)
- Single-column forms with clear sections
- Auto-save indicators
- Preview pane for resume/cover letter templates

## Images

**Hero Section:** 
- Include a professional, modern illustration or image showing automation/AI at work (abstract representation of documents being processed, or clean workspace aesthetic)
- Placement: Full-width hero section on dashboard welcome screen
- Treatment: Subtle gradient overlay for text readability
- Buttons on hero: Use backdrop-blur-md for button backgrounds

**Job Listing Cards:**
- Company logo placeholders (use placeholder service initially)
- Fallback: First letter of company name in circular badge if no logo

**Empty States:**
- Friendly illustrations for "No jobs found", "No applications yet", "Campaign paused"
- Keep illustrations minimal, professional, encouraging

**Background Patterns:**
- Subtle dot or grid patterns in empty states
- No distracting background images in main content areas

## Special Considerations

**Trust & Professionalism:**
- Use professional language throughout
- Clear data privacy messaging
- Secure API key input with masked display
- Professional iconography (Heroicons recommended)

**Status Communication:**
- Clear visual hierarchy for application states
- Use consistent badge system across all views
- Provide helpful tooltips for status meanings

**Responsive Behavior:**
- Sidebar collapses to hamburger menu on mobile
- Cards stack to single column on mobile
- Tables convert to card view on smaller screens
- Filters move to slide-out panel on mobile

**Accessibility:**
- High contrast for all status indicators
- Clear focus states on all interactive elements
- Keyboard navigation support throughout
- Screen reader-friendly status updates