# ASTRA MAISON — Commercial Flooring Platform & Admin Studio V4.0

> Premium, enterprise-grade commercial flooring web application and content management system for **ASTRA MAISON** (Designing Elegant Living), engineered for healthcare facilities, international airport concourses, corporate workspaces, and luxury interiors.

---

## 🏛️ System Overview

The application is structured into two independent access environments sharing a unified, secure database and service layer:

1. **Public Website (`/`)**:
   - Master Multi-Page Architecture: Home, Products Overview, Series 01-04 Detail Pages, Services, Landmark Portfolio, Blog Guides, Careers, Contact & E-Catalog Desk, Privacy Policy, Terms & Conditions.
   - Non-stop continuous architectural hero video walkthrough.
   - Interactive room visualizers and texture pattern selectors.
   - Floating WhatsApp (`+91 95000 84977`) and Live Chat concierge widgets.
   - Zero administrative links, buttons, or indicators exposed to public visitors.

2. **Private Admin Dashboard — ASTRA MAISON — ADMIN STUDIO V4.0 (`/admin`)**:
   - Independent, secure administrative interface inspired by modern enterprise SaaS products.
   - **System 01: Complete Website CMS**: Page management, homepage section editor, product series & patterns manager, landmark portfolio projects, centralized media library, technical blog articles, career vacancies, verified testimonials, and global SEO metadata.
   - **System 02: Advanced Website Analytics**: Real-time live visitors, active engagement duration (excluding hidden/idle tabs), anonymous visitor journeys, per-URL analytics, product performance, traffic acquisition channels, device distributions, and CSV/Excel report exports.
   - **System 03: Simple Automatic Website Leads**: Automatic collection from all public enquiry forms, permanent database storage with unique lead IDs (`AM-LEAD-YYYY-XXXX`), search and date filters, contact copy, and CSV/Excel export.
   - **Dual Theme System**: Full Light & Dark themes with instant toggle and zero impact on public website styling.
   - **Collapsible Animated Sidebar**: Grouped navigation with live lead notification badges, responsive mobile drawer, and icon-only collapsed mode.

---

## 📂 Project Architecture

```
astra-maison/
├── public/
│   ├── assets/
│   │   ├── brand/               # Official Astra Maison logos
│   │   ├── hero/                # Architectural video & perspective stills
│   │   ├── patterns/            # Swatch textures (Homogeneous, Heterogeneous, SPC, Carpet)
│   │   └── rooms/               # High-resolution architectural renders
│   ├── Astra-E-Catalog.pdf      # Complete 9.5MB Technical Specification E-Catalog
│   ├── _redirects               # SPA routing rewrite fallback
│   ├── robots.txt               # Public indexing rules (strictly disallows /admin)
│   └── sitemap.xml              # XML Sitemap (excludes administrative routes)
├── src/
│   ├── admin/                   # ASTRA MAISON — ADMIN STUDIO V4.0
│   │   ├── components/
│   │   │   ├── AdminAuthGuard.jsx     # Route protection & session validation
│   │   │   ├── AdminHeader.jsx        # Top bar: search, leads bell, theme toggle, profile
│   │   │   ├── AdminLayout.jsx        # Master layout & noindex metadata
│   │   │   └── AdminSidebar.jsx       # Collapsible animated navigation
│   │   ├── context/
│   │   │   └── AdminThemeContext.jsx  # Scoped Dark/Light theme provider
│   │   └── pages/
│   │       ├── AdminDashboardOverview.jsx  # Executive KPIs & quick actions
│   │       ├── AdminLoginPage.jsx          # Isolated branded admin authentication
│   │       ├── analytics/
│   │       │   └── AdminAnalyticsPage.jsx  # 7-tab visitor intelligence & reports
│   │       ├── leads/
│   │       │   └── AdminLeadsPage.jsx      # Permanent enquiry table & CSV export
│   │       ├── cms/
│   │       │   ├── AdminHomepageCMS.jsx    # Homepage section editor
│   │       │   ├── AdminProductsCMS.jsx    # Product series & swatches manager
│   │       │   ├── AdminCategoriesCMS.jsx  # Category taxonomy manager
│   │       │   ├── AdminPortfolioCMS.jsx   # Landmark projects editor
│   │       │   ├── AdminMediaLibraryCMS.jsx# Digital asset library & previews
│   │       │   ├── AdminPagesCMS.jsx       # Public routes SEO manager
│   │       │   ├── AdminBlogCMS.jsx        # Technical articles editor
│   │       │   ├── AdminCareersCMS.jsx     # Job vacancies manager
│   │       │   ├── AdminTestimonialsCMS.jsx# Client reviews editor
│   │       │   └── AdminSeoCMS.jsx         # Global SEO & Open Graph settings
│   │       └── system/
│   │           ├── AdminActivityLogs.jsx   # Audit trail of administrative actions
│   │           └── AdminSettings.jsx       # Brand contact info & password security
│   ├── components/              # Public Website Components
│   │   ├── layout/              # Navbar, Footer, ScrollToTop
│   │   ├── sections/            # Hero, Products, Services, Portfolio, Reviews, Contact
│   │   └── ui/                  # Buttons, Cards, Modals, Section Headers
│   ├── data/                    # Seed configs & catalog data
│   ├── pages/                   # Public Route Pages (Home, Products, Contact, etc.)
│   ├── services/
│   │   ├── db.js                # Unified database engine (localStorage + Supabase ready)
│   │   ├── defaultData.js       # Initial master production dataset
│   │   ├── supabaseClient.js    # Supabase PostgreSQL client configuration
│   │   └── useAnalyticsTracker.js # Client-side privacy-conscious telemetry hook
│   ├── App.jsx                  # Master Router with isolated Public & Admin layouts
│   ├── index.css                # Tailwind CSS + Admin Dual Theme styles
│   └── main.jsx                 # Application entry point
├── supabase/
│   └── migrations/
│       └── 20261129_admin_studio_v4.sql # Production PostgreSQL migration & RLS
├── netlify.toml                 # Netlify deploy headers & rewrites
├── vercel.json                  # Vercel configuration & rewrites
└── vite.config.js               # Vite config with manual chunk optimization
```

---

## 🚀 Local Development

### 1. Installation
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The server will start locally:
- **Public Website**: [http://localhost:5173/](http://localhost:5173/)
- **Admin Studio Login**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
- **Admin Dashboard**: [http://localhost:5173/admin](http://localhost:5173/admin)

---

## 🔐 Administrative Access Credentials

Initial master administrator credentials:
- **Email**: `admin@astramaison.com`
- **Password**: `admin123`

*(Password can be updated at any time from **Admin Studio → Admin Settings** or directly in the Supabase `admin_users` table).*

---

## 💾 Backend & Database Configuration

The application is engineered with a **dual-mode database architecture**:

1. **Local Persistent Engine (Active by default)**:
   - Stores all CMS updates, media assets, website leads, and analytics sessions permanently in `localStorage` with initial seeding from `src/services/defaultData.js`.
   - Guaranteed persistence across browser refreshes and system restarts.
   - Zero external cloud configuration required for local evaluation.

2. **Production Supabase PostgreSQL (Cloud Ready)**:
   - To connect Supabase, configure the following environment variables in `.env`:
     ```env
     VITE_SUPABASE_URL=https://your-project.supabase.co
     VITE_SUPABASE_ANON_KEY=your-anon-key
     ```
   - Execute the SQL migration script located at:
     [supabase/migrations/20261129_admin_studio_v4.sql](file:///F:/Website/astra%20maison/supabase/migrations/20261129_admin_studio_v4.sql)
   - The migration provisions all 14 tables, UUID extensions, performance indexes, and Row-Level Security (RLS) policies guaranteeing public visitors can only read published content and submit enquiry leads.

---

## 📊 Analytics Telemetry Specifications

- **Active Engagement Measurement**: Utilizes the HTML5 Page Visibility API and activity heartbeats. Tracking automatically pauses when the visitor minimizes the window or switches tabs.
- **Privacy Compliance**: No invasive keystroke logging, no raw IP retention, and approximate regional location attribution only.
- **Admin Exclusion**: Administrative visits to `/admin/*` are strictly excluded from website statistics.

---

## 📥 Website Leads Collection Workflow

1. Public visitor submits enquiry on `/contact`, `/products/:id`, or landing forms.
2. Form validates customer name, phone number, email, and project scope.
3. Database writes the record with unique ID format: `AM-LEAD-2026-XXXX`.
4. Lead appears instantly in **Admin Studio → Website Leads** (`/admin/leads`).
5. Live notification counter increments on the header bell and sidebar badge.
6. Admin can view full details, copy customer contact with one click, or export to CSV/Excel.

---

## 📦 Production Build & Deployment

```bash
# Verify build
npm run build

# Preview production build locally
npm run preview
```

### Production Domain Configuration:
- **Public Domain**: `https://astramaison.com`
- **Private Admin Subdomain**: `https://admin.astramaison.com` (can point to the same deployment with subdomain rewrite or `/admin` routing).
- Configured for zero-config deployment on **Vercel**, **Cloudflare Pages**, or **Netlify** with included SPA rewrites in `_redirects` and `vercel.json`.

---

## 🔒 Security & Search Engine Directives

- **Robots Exclusion**: `public/robots.txt` explicitly disallows `/admin/` and `/admin`.
- **Dynamic Meta Tags**: [AdminLayout.jsx](file:///F:/Website/astra%20maison/src/admin/components/AdminLayout.jsx) injects `<meta name="robots" content="noindex, nofollow" />` across all administrative routes.
- **Public Isolation**: The public website source contains no administrative links, buttons, or exposed customer data.
