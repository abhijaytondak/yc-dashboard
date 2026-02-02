# 🚀 Local Development Setup

## Prerequisites

Make sure you have these installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** or **pnpm** (comes with Node.js)

---

## 📦 Step 1: Download Your Project Files

Since this is a Figma Make project, you'll need to download all the files to your local machine:

1. **Export/Download all files** from this project
2. Create a new folder on your computer (e.g., `vectorshift-dashboard`)
3. Place all the downloaded files in that folder

Your folder structure should look like this:
```
vectorshift-dashboard/
├── components/
├── imports/
├── styles/
├── utils/
├── supabase/
├── App.tsx
├── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── postcss.config.js
└── LOCAL_SETUP.md (this file)
```

---

## 🔧 Step 2: Install Dependencies

Open your terminal/command prompt in the project folder and run:

```bash
npm install
```

Or if you prefer yarn:
```bash
yarn install
```

Or with pnpm:
```bash
pnpm install
```

This will install all required packages including:
- React & React DOM
- React Router
- Lucide Icons
- Recharts
- Supabase Client
- Tailwind CSS v4
- TypeScript
- Vite

---

## 🎨 Step 3: Handle Figma Assets

The project imports images using `figma:asset/...` which won't work locally. You have two options:

### Option A: Create placeholder assets
```bash
mkdir -p public/assets
# Add placeholder images to public/assets/
```

### Option B: Update imports to use local images
Replace all `figma:asset/...` imports with local image paths in:
- `/components/Sidebar.tsx`
- Any other components using figma assets

Example:
```typescript
// Before (Figma Make)
import imgImage3 from 'figma:asset/2840b31b6b695ceceb345260bed7f08c43dd7624.png';

// After (Local)
import imgImage3 from '/public/assets/image3.png';
```

---

## 🔐 Step 4: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
# .env.local
VITE_SUPABASE_URL=https://wezcqjrjmzjggnswdngd.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM
```

Then update `/utils/supabase/info.tsx` to use env variables:

```typescript
export const projectId = import.meta.env.VITE_SUPABASE_URL?.split('//')[1]?.split('.')[0] || 'wezcqjrjmzjggnswdngd';
export const publicAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';
```

---

## 🚀 Step 5: Start the Development Server

Run this command:

```bash
npm run dev
```

Or with yarn:
```bash
yarn dev
```

Or with pnpm:
```bash
pnpm dev
```

You should see output like:
```
  VITE v5.1.6  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

---

## 🌐 Step 6: Open in Browser

Your app will automatically open at:
```
http://localhost:3000
```

If it doesn't open automatically, manually navigate to that URL in your browser.

---

## 🎉 You're Live!

Your VectorShift AI Dashboard is now running locally! You can:

✅ **Navigate the dashboard** - All UI components should work
✅ **Test the Automated Auditor** - Click on the "Automated Auditor" card
✅ **Test the API** - Click "🧪 Test API" in the sidebar
✅ **Make changes** - Edit any file and see live updates (hot reload)

---

## 🐛 Troubleshooting

### Issue: Port 3000 is already in use
**Solution:** Change the port in `vite.config.ts`:
```typescript
server: {
  port: 3001, // or any available port
  open: true,
}
```

### Issue: Module not found errors
**Solution:** Make sure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Figma asset imports failing
**Solution:** Replace `figma:asset` imports with local image paths (see Step 3)

### Issue: TypeScript errors
**Solution:** Check `tsconfig.json` and make sure all paths are correct

### Issue: Supabase connection errors
**Solution:** Verify your `.env.local` file has the correct credentials

---

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔗 Your Backend is Still Live!

Your Supabase backend is already deployed and accessible at:
```
https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057
```

The local frontend will connect to this backend automatically!

---

## 📚 Project Structure

```
vectorshift-dashboard/
├── components/          # React components
│   ├── Sidebar.tsx
│   ├── AgentCard.tsx
│   ├── AuditDetailPage.tsx
│   └── TestAPIEndpoints.tsx
├── styles/              # Global CSS (Tailwind v4)
│   └── globals.css
├── utils/               # Utility functions
│   └── supabase/
│       └── info.tsx     # Supabase config
├── imports/             # Imported assets/components
├── supabase/            # Backend code (Edge Functions)
│   └── functions/
│       └── server/
├── App.tsx              # Main app component
├── main.tsx             # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript config
└── postcss.config.js    # PostCSS config
```

---

## 🎨 Tech Stack

- **Frontend Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Charts:** Recharts
- **Routing:** React Router v6
- **Backend:** Supabase Edge Functions (Hono + TypeScript)
- **Database:** Supabase (PostgreSQL)
- **AI:** Google Gemini API

---

## 💡 Next Steps

1. ✅ Customize the dashboard UI
2. ✅ Add more AI agents
3. ✅ Enhance the audit functionality
4. ✅ Add user authentication
5. ✅ Deploy to production (Vercel, Netlify, etc.)

---

## 📞 Need Help?

- Check the browser console for errors (F12 or Cmd+Option+I)
- Check the terminal for build errors
- Review the Vite documentation: https://vitejs.dev/
- Review the React documentation: https://react.dev/

---

**Happy Coding! 🚀**
