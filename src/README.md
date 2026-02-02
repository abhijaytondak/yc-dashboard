# 🚀 VectorShift AI Dashboard

A fully functional financial audit dashboard with AI-powered document comparison, built with React, TypeScript, Tailwind CSS v4, and Supabase.

![Dashboard Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![React](https://img.shields.io/badge/React-18.3-61dafb)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

---

## 🎯 **IMPORTANT: You're in Figma Make!**

### 🌐 **Your App is ALREADY LIVE!**
**Click the PREVIEW button in Figma Make** to see your app running right now!

### 💻 **Want to Run Locally?**
See [FIGMA_MAKE_vs_LOCAL.md](./FIGMA_MAKE_vs_LOCAL.md) for step-by-step instructions.

**Quick Steps:**
1. Download/export all files from Figma Make
2. Open terminal **on your computer** (not Figma's terminal)
3. Run: `npm install && npm run dev`
4. Open: `http://localhost:3000`

---

## ✨ Features

### 🎯 Dashboard
- **Finance Agents Grid** - Collection of AI-powered agents
- **Search & Filter** - Find agents quickly
- **Responsive Design** - Works on all devices

### 🔍 Automated Auditor
- **File Upload** - Drag & drop PPTX/Excel files
- **AI Comparison** - Powered by Google Gemini
- **Real-time Processing** - Live audit progress
- **Issue Detection** - Identify discrepancies automatically
- **Full-Screen Results** - Beautiful audit report view
- **Slide-by-Slide Breakdown** - Navigate issues by slide
- **Color-Coded Badges** - Visual severity indicators
- **Issue Management** - Resolve or ignore issues
- **Document Preview** - Inline issue markers

### 🔌 Backend API
- **RESTful API** - OpenAPI-compliant endpoints
- **CRUD Operations** - Complete audit lifecycle
- **Status Tracking** - Real-time audit progress
- **Issue Management** - Resolve, ignore, rerun
- **Structured Data** - JSON-based comparison units

### 🧪 API Testing
- **Built-in Test Page** - Test all endpoints
- **Live Response Viewer** - See API responses in real-time
- **Easy Debugging** - Console logging enabled

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Build Tool** | Vite |
| **Icons** | Lucide React |
| **Charts** | Recharts |
| **Routing** | React Router v6 |
| **Backend** | Supabase Edge Functions |
| **Runtime** | Deno (TypeScript) |
| **Web Framework** | Hono |
| **Database** | Supabase (PostgreSQL) |
| **AI** | Google Gemini API |
| **Storage** | Supabase Storage |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

That's it! 🎉

> 📖 **Detailed setup:** See [LOCAL_SETUP.md](./LOCAL_SETUP.md)  
> ⚡ **3-minute guide:** See [QUICKSTART.md](./QUICKSTART.md)

---

## 🔗 Deployed Links

### Backend API (Already Live!)
```
https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057
```

### API Documentation
See [DEPLOYMENT_INFO.md](./DEPLOYMENT_INFO.md) for:
- All API endpoints
- cURL examples
- Postman collections
- Authentication details

---

## 📁 Project Structure

```
vectorshift-dashboard/
├── components/              # React components
│   ├── Sidebar.tsx         # Left navigation sidebar
│   ├── AgentCard.tsx       # Agent display cards
│   ├── SearchBar.tsx       # Search functionality
│   ├── AuditDetailPage.tsx # Main audit interface
│   ├── AuditResults.tsx    # Full-screen results view
│   └── TestAPIEndpoints.tsx # API testing page
│
├── styles/
│   └── globals.css         # Tailwind v4 global styles
│
├── utils/
│   └── supabase/
│       └── info.tsx        # Supabase configuration
│
├── supabase/functions/server/
│   ├── index.tsx           # Main server file
│   └── kv_store.tsx        # Database utilities
│
├── imports/                 # Figma imported assets
│
├── App.tsx                 # Main application
├── main.tsx                # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.ts          # Vite config
├── tsconfig.json           # TypeScript config
└── postcss.config.js       # PostCSS config
```

---

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Utilities
npm install          # Install dependencies
```

---

## 🔌 API Endpoints

### Audit Management
```bash
POST   /audits                              # Create new audit
GET    /audits/{audit_id}/status            # Get audit status
GET    /audits/{audit_id}/issues            # List all issues
GET    /audits/{audit_id}/issues/{issue_id} # Get issue details
PATCH  /audits/{audit_id}/issues/{issue_id}/resolve  # Resolve issue
PATCH  /audits/{audit_id}/issues/{issue_id}/ignore   # Ignore issue
POST   /audits/{audit_id}/rerun             # Rerun audit
```

### Health Check
```bash
GET    /health                              # Server health check
```

> 🔐 **Authentication:** All endpoints require `Authorization: Bearer YOUR_ANON_KEY` header

---

## 🧪 Testing

### Option 1: Built-in Test Page
1. Run the app locally
2. Click **"🧪 Test API"** in the sidebar
3. Test endpoints with one click

### Option 2: cURL
```bash
curl -X POST "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -d '{
    "user_file_url": "https://example.com/deck.pptx",
    "source_file_url": "https://example.com/model.xlsx",
    "instructions": "Compare financial data"
  }'
```

### Option 3: Postman/Insomnia
Import base URL and test all endpoints interactively.

---

## 🎨 Key Features Explained

### 1. Automated Auditor
Upload two files (presentation deck + financial model) and let AI compare them:
- Extracts text and data from both files
- Compares metrics using structured comparison units
- Identifies discrepancies with tolerance levels
- Generates detailed issue reports
- Provides slide-by-slide navigation

### 2. Issue Management
Each detected issue includes:
- **Severity:** CRITICAL, WARNING, or SUCCESS
- **Title & Description:** What's wrong
- **Source Details:** Which file/sheet/cell
- **Slide Reference:** Which slide has the issue
- **Values:** Deck value vs Source value
- **Variance:** Calculated difference
- **Actions:** Resolve or ignore

### 3. Real-time Processing
- Live progress updates during audit
- Toast notifications on completion
- Smooth animations and transitions
- Responsive UI that works everywhere

### 4. API Testing
- Test all endpoints without leaving the app
- See request/response in real-time
- Auto-capture audit IDs for follow-up tests
- Helpful error messages

---

## 🔐 Environment Variables

Create `.env.local` file:

```bash
VITE_SUPABASE_URL=https://wezcqjrjmzjggnswdngd.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

> ⚠️ **Note:** The anon key is already in `/utils/supabase/info.tsx`

---

## 🐛 Troubleshooting

### Build Errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
npm run dev -- --port 3001
```

### Figma Asset Errors
Comment out or replace `figma:asset/...` imports with local images.

### TypeScript Errors
Check `tsconfig.json` and ensure all paths are correct.

---

## 📦 Dependencies

### Core
- `react` - UI library
- `react-dom` - React DOM rendering
- `react-router` - Client-side routing
- `typescript` - Type safety

### UI & Styling
- `tailwindcss` - Utility-first CSS
- `lucide-react` - Icon library
- `sonner` - Toast notifications
- `recharts` - Chart library

### Backend
- `@supabase/supabase-js` - Supabase client
- `hono` - Web framework for Edge Functions

### Dev Tools
- `vite` - Fast build tool
- `@vitejs/plugin-react` - React plugin for Vite

---

## 🌟 What's Next?

- ✅ Add more AI agents (Report Summarizer, etc.)
- ✅ Implement user authentication
- ✅ Add export functionality (PDF/Excel)
- ✅ Create audit history/dashboard
- ✅ Add email notifications
- ✅ Deploy to production (Vercel/Netlify)
- ✅ Add real PDF/Excel parsing
- ✅ Enhance AI prompt engineering
- ✅ Add collaborative features

---

## 📄 License

This project is created with Figma Make.

---

## 🤝 Support

Need help? Check these resources:
- [LOCAL_SETUP.md](./LOCAL_SETUP.md) - Detailed setup guide
- [QUICKSTART.md](./QUICKSTART.md) - 3-minute quick start
- [DEPLOYMENT_INFO.md](./DEPLOYMENT_INFO.md) - API documentation

---

## 🎉 Credits

Built with:
- **Figma Make** - No-code web app builder
- **React** - UI library
- **Supabase** - Backend infrastructure
- **Google Gemini** - AI capabilities
- **Tailwind CSS** - Styling

---

**Made with ❤️ using Figma Make**

🚀 **Start building now:** `npm install && npm run dev`