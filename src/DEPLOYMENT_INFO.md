# 🚀 Deployment Information

## Your VectorShift Dashboard is LIVE!

### 🌐 Deployed Platform URL
Your application is automatically deployed and accessible at:
```
https://www.figma.com/design/[YOUR_FILE_ID]/[YOUR_FILE_NAME]
```

*Note: The exact URL depends on your Figma file. You can access it from your Figma Make dashboard.*

---

## 🔌 Backend API (Already Deployed!)

### Base URL
```
https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057
```

### API Endpoints

#### 1. Health Check
```bash
GET /health
```

#### 2. Create Audit
```bash
POST /audits
Content-Type: application/json
Authorization: Bearer YOUR_ANON_KEY

{
  "user_file_url": "https://example.com/deck.pptx",
  "source_file_url": "https://example.com/model.xlsx",
  "instructions": "Compare financial data"
}
```

#### 3. Get Audit Status
```bash
GET /audits/{audit_id}/status
Authorization: Bearer YOUR_ANON_KEY
```

#### 4. List Issues
```bash
GET /audits/{audit_id}/issues
Authorization: Bearer YOUR_ANON_KEY
```

#### 5. Get Issue Detail
```bash
GET /audits/{audit_id}/issues/{issue_id}
Authorization: Bearer YOUR_ANON_KEY
```

#### 6. Resolve Issue
```bash
PATCH /audits/{audit_id}/issues/{issue_id}/resolve
Content-Type: application/json
Authorization: Bearer YOUR_ANON_KEY

{
  "resolved_by": "User Name"
}
```

#### 7. Ignore Issue
```bash
PATCH /audits/{audit_id}/issues/{issue_id}/ignore
Authorization: Bearer YOUR_ANON_KEY
```

#### 8. Rerun Audit
```bash
POST /audits/{audit_id}/rerun
Content-Type: application/json
Authorization: Bearer YOUR_ANON_KEY

{
  "instructions": "Updated instructions"
}
```

---

## 🧪 Testing Your API

### Option 1: Use the Built-in Test Page
1. Click **"🧪 Test API"** in the sidebar
2. Click buttons to test each endpoint
3. View responses in real-time

### Option 2: Test with cURL
```bash
# Create an audit
curl -X POST "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM" \
  -d '{
    "user_file_url": "https://example.com/deck.pptx",
    "source_file_url": "https://example.com/model.xlsx",
    "instructions": "Test audit"
  }'
```

### Option 3: Test with Postman
1. Import the base URL: `https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057`
2. Add header: `Authorization: Bearer YOUR_ANON_KEY`
3. Send requests to endpoints

---

## 🔑 Your Credentials

### Supabase Project ID
```
wezcqjrjmzjggnswdngd
```

### Anon Key (Public - Safe for Frontend)
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM
```

---

## ✅ What's Already Working

- ✅ **Frontend**: Fully deployed React app with VectorShift dashboard
- ✅ **Backend**: TypeScript Edge Functions on Supabase (auto-deployed)
- ✅ **Database**: Key-value store for audit data
- ✅ **AI Integration**: Google Gemini API (gemini-1.5-flash model)
- ✅ **Auth**: Authorization header validation
- ✅ **CORS**: Open CORS for all origins
- ✅ **All Endpoints**: Complete OpenAPI-compliant REST API

---

## 📝 Notes

### Python Backend (Optional)
The Python FastAPI backend code is available in `/python-backend/main.py` for reference, but **you don't need it** because:
- The TypeScript backend has the exact same functionality
- It's already deployed and running on Supabase
- No additional deployment steps required

### Local Testing
If you want to test the API locally, you can:
1. Use the built-in **Test API** page (easiest)
2. Use browser DevTools Console
3. Use Postman/Insomnia
4. Use cURL commands

---

## 🎉 Ready to Use!

Click **"🧪 Test API"** in your sidebar to start testing immediately!
