# 📥 How to Download & Run Locally

Since you're using **Figma Make**, here's how to get your project running on localhost:

---

## 📋 Method 1: Manual Download (Easiest)

### Step 1: Copy All Files
You need to copy all these files to your local computer:

**Root files:**
```
✅ App.tsx
✅ main.tsx
✅ index.html
✅ package.json
✅ vite.config.ts
✅ tsconfig.json
✅ postcss.config.js
✅ .gitignore
✅ README.md
✅ QUICKSTART.md
✅ LOCAL_SETUP.md
```

**Folders:**
```
✅ components/ (all .tsx files inside)
✅ styles/ (globals.css)
✅ utils/ (supabase folder)
✅ imports/ (if you have Figma assets)
✅ supabase/ (backend code)
```

### Step 2: Create Project Folder
```bash
mkdir vectorshift-dashboard
cd vectorshift-dashboard
```

### Step 3: Place Files
Move all downloaded files into the `vectorshift-dashboard` folder.

### Step 4: Install & Run
```bash
npm install
npm run dev
```

🎉 **Done!** Open http://localhost:3000

---

## 🔥 Method 2: Using Git (If Available)

If Figma Make supports Git export:

```bash
# Clone or download the repo
git clone <your-repo-url>
cd vectorshift-dashboard

# Install dependencies
npm install

# Run locally
npm run dev
```

---

## 📦 Method 3: Export from Figma

1. In Figma Make, look for **Export** or **Download** option
2. Export the entire project as a ZIP file
3. Extract the ZIP to a folder
4. Open terminal in that folder:
   ```bash
   npm install && npm run dev
   ```

---

## ⚡ Quick Checklist

Before running locally, make sure you have:

- [ ] All `.tsx` files from `/components` folder
- [ ] `App.tsx` and `main.tsx` in root
- [ ] `index.html` in root
- [ ] `package.json` with dependencies
- [ ] `vite.config.ts` for Vite setup
- [ ] `styles/globals.css` for Tailwind
- [ ] Node.js 18+ installed on your computer

---

## 🛠️ After Download

### 1. Install Dependencies
```bash
npm install
```

### 2. Fix Figma Assets (Optional)
If you see errors about `figma:asset`, do this:

**Open `/components/Sidebar.tsx` and comment out:**
```typescript
// import imgImage3 from 'figma:asset/...';
// import imgKpmgIconJpeg from 'figma:asset/...';
```

### 3. Set Up Environment Variables
Create `.env.local` file:
```bash
VITE_SUPABASE_URL=https://wezcqjrjmzjggnswdngd.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM
```

### 4. Start Dev Server
```bash
npm run dev
```

### 5. Open Browser
Navigate to: **http://localhost:3000**

---

## 🎯 Your Complete File List

Make sure you download ALL of these:

### Core Files (Required)
```
App.tsx
main.tsx
index.html
package.json
vite.config.ts
tsconfig.json
postcss.config.js
```

### Component Files
```
components/Sidebar.tsx
components/AgentCard.tsx
components/SearchBar.tsx
components/AuditDetailPage.tsx
components/AuditResults.tsx
components/TestAPIEndpoints.tsx
components/figma/ImageWithFallback.tsx
```

### Style Files
```
styles/globals.css
```

### Utility Files
```
utils/supabase/info.tsx
```

### Backend Files (Optional - Already deployed)
```
supabase/functions/server/index.tsx
supabase/functions/server/kv_store.tsx
```

### Documentation
```
README.md
QUICKSTART.md
LOCAL_SETUP.md
DEPLOYMENT_INFO.md
```

---

## 🚨 Common Issues

### "Cannot find module"
**Fix:** Make sure you copied the entire `components/` and `utils/` folders.

### "Port 3000 in use"
**Fix:** Use different port:
```bash
npm run dev -- --port 3001
```

### "figma:asset not found"
**Fix:** Comment out figma asset imports (see step 2 above).

### "Supabase not defined"
**Fix:** Create `.env.local` file with your credentials.

---

## 💡 Pro Tips

1. **Use VS Code** - Best IDE for this project
2. **Install Extensions:**
   - ESLint
   - Prettier
   - Tailwind CSS IntelliSense
3. **Enable Auto-Save** - For hot reload
4. **Use Chrome DevTools** - For debugging

---

## 🎉 Success!

Once running, you should see:
- ✅ Dashboard with agent cards
- ✅ Sidebar navigation
- ✅ Search functionality
- ✅ Automated Auditor page
- ✅ API Test page

---

## 📞 Need Help?

1. Check browser console (F12)
2. Check terminal for errors
3. Review `LOCAL_SETUP.md` for detailed instructions
4. Review `QUICKSTART.md` for fast setup

---

**Your backend is already live at:**
```
https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057
```

**So you only need to run the frontend locally!** 🚀

---

**Ready? Let's go:**

```bash
cd vectorshift-dashboard
npm install && npm run dev
```

🎊 **You're now running on localhost!**
