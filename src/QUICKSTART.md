# ⚡ QUICKSTART - Run Locally in 3 Minutes

## 🎯 Super Fast Setup

### 1️⃣ Download Project Files
Download all files from your Figma Make project to a folder on your computer.

### 2️⃣ Open Terminal
```bash
cd /path/to/your/project/folder
```

### 3️⃣ Install & Run
```bash
npm install && npm run dev
```

That's it! Your app will open at **http://localhost:3000** 🎉

---

## 🔥 One-Line Install (Copy & Paste)

```bash
npm install && npm run dev
```

---

## ⚠️ If You Get Errors

### Error: "figma:asset not found"
**Quick Fix:** Comment out these lines in `/components/Sidebar.tsx`:
```typescript
// import imgImage3 from 'figma:asset/...';
// import imgKpmgIconJpeg from 'figma:asset/...';
```

### Error: "Port 3000 already in use"
**Quick Fix:** Use a different port:
```bash
npm run dev -- --port 3001
```

### Error: "Module not found"
**Quick Fix:** Reinstall dependencies:
```bash
rm -rf node_modules && npm install
```

---

## 🧪 Test the API

Once running, click **"🧪 Test API"** in the sidebar to test your backend!

---

## 📱 Access Your App

- **Local:** http://localhost:3000
- **Network:** http://[your-ip]:3000 (for mobile testing)

---

## 🎨 Make Changes

Edit any `.tsx` file and see instant updates in your browser! No refresh needed.

---

**That's it! You're running locally!** 🚀

For detailed setup instructions, see `LOCAL_SETUP.md`
