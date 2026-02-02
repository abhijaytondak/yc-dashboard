# 🧪 Test Your Service - Step by Step

##  Step 1: Prepare Test Files

You need two publicly accessible files:

### Option A: Use Sample URLs
```
Deck (PPTX): Upload your presentation to Google Drive/Dropbox, get public link
Excel (XLSX): Upload your financial model to Google Drive/Dropbox, get public link
```

### Option B: Use These Test Services
- https://file.io - Temporary file hosting
- https://tmpfiles.org - Quick file sharing
- Google Drive (set to "Anyone with link can view")

---

## 🚀 Step 2: Create Your First Audit

### Method 1: Using the Dashboard UI

1. **Go to your live app:**
   ```
   https://ferry-record-95254599.figma.site/
   ```

2. **Click "Automated Auditor"** card

3. **Upload files** or paste URLs

4. **Click "Run Audit"**

5. **Watch the progress bar** fill up

6. **View results** when complete!

---

### Method 2: Using API Directly (cURL)

```bash
# Create audit
curl -X POST "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM" \
  -d '{
    "user_file_url": "YOUR_PPTX_URL_HERE",
    "source_file_url": "YOUR_EXCEL_URL_HERE",
    "instructions": "Compare all financial metrics"
  }'
```

**Response:**
```json
{
  "audit_id": "550e8400-e29b-41d4-a716-446655440000",
  "status": "processing"
}
```

**Save the audit_id!** You'll need it to check status.

---

## 📊 Step 3: Check Audit Status

```bash
# Replace {AUDIT_ID} with the ID from step 2
curl -X GET "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits/{AUDIT_ID}/status" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM"
```

**Response:**
```json
{
  "audit_id": "550e8400-e29b-41d4-a716-446655440000",
  "status": "completed",
  "progress_pct": 100
}
```

**Status Values:**
- `processing` - Files being downloaded/processed
- `downloading_files` - Downloading files
- `processing_user_file` - Extracting deck data
- `building_comparison` - Building comparison units
- `running_ai_analysis` - AI analyzing differences
- `completed` - Audit finished!
- `failed` - Error occurred

---

## 🔍 Step 4: Get Audit Results

```bash
# Get all issues
curl -X GET "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits/{AUDIT_ID}/issues" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM"
```

**Response:**
```json
{
  "audit_id": "550e8400...",
  "summary": {
    "total_issues": 5,
    "critical": 2,
    "warning": 2,
    "success": 1,
    "resolved": 0
  },
  "slides": [
    { "slide_number": 3, "issue_count": 2 },
    { "slide_number": 5, "issue_count": 1 },
    { "slide_number": 8, "issue_count": 2 }
  ],
  "issues": [
    {
      "issue_id": "issue_0",
      "slide_number": 3,
      "severity": "CRITICAL",
      "title": "Revenue mismatch detected",
      "hover_summary": "Deck shows $1.2M but source shows $1.5M"
    },
    ...
  ]
}
```

---

## 🎯 Step 5: Get Issue Details

```bash
# Get specific issue details
curl -X GET "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits/{AUDIT_ID}/issues/{ISSUE_ID}" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM"
```

**Response:**
```json
{
  "issue_id": "issue_0",
  "slide_number": 3,
  "severity": "CRITICAL",
  "title": "Revenue mismatch detected",
  "hover_summary": "Deck shows $1.2M but source shows $1.5M",
  "user_file_value": "$1.2M",
  "source_file_value": "$1.5M",
  "mismatch_pct": 25.0,
  "reason": "The revenue value in slide 3 does not match the source...",
  "source_details": {
    "file": "Financial Model Q4",
    "sheet": "Revenue",
    "cell": "G42"
  },
  "activity_log": [
    {
      "timestamp": "2026-02-01T10:00:00Z",
      "message": "Issue detected during audit"
    }
  ]
}
```

---

## ✅ Step 6: Resolve an Issue

```bash
# Mark issue as resolved
curl -X PATCH "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits/{AUDIT_ID}/issues/{ISSUE_ID}/resolve" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM" \
  -d '{
    "resolved_by": "test@example.com"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Issue marked as resolved"
}
```

---

## 🚫 Step 7: Ignore an Issue

```bash
# Mark issue as ignored
curl -X PATCH "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits/{AUDIT_ID}/issues/{ISSUE_ID}/ignore" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM"
```

**Response:**
```json
{
  "success": true,
  "message": "Issue marked as ignored"
}
```

---

## 🔄 Step 8: Rerun Audit

```bash
# Rerun audit with same or new files
curl -X POST "https://wezcqjrjmzjggnswdngd.supabase.co/functions/v1/make-server-7e7b7057/audits/{AUDIT_ID}/rerun" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM" \
  -d '{
    "user_file_url": "NEW_PPTX_URL",
    "source_file_url": "NEW_EXCEL_URL",
    "instructions": "Focus on Q4 metrics only"
  }'
```

---

## 🎮 Step 9: Test Using the Built-in Test Page

1. Go to your dashboard: https://ferry-record-95254599.figma.site/

2. Click **"🧪 Test API"** in the sidebar

3. Test each endpoint with one click!

---

## 📋 Quick Test Checklist

- [ ] Create audit with two file URLs
- [ ] Check audit status shows "processing"
- [ ] Wait for status to become "completed"
- [ ] Get list of all issues
- [ ] Get details of one specific issue
- [ ] Resolve an issue
- [ ] Ignore an issue
- [ ] Rerun the audit

---

## 🐛 Troubleshooting

### Issue: "File download failed"
**Solution:** Make sure file URLs are publicly accessible (no login required)

### Issue: "Gemini API key not configured"
**Solution:** Your key is already configured! This shouldn't happen.

### Issue: "Audit status stuck at 'processing'"
**Solution:** Check Supabase logs:
1. Go to https://app.supabase.com/project/wezcqjrjmzjggnswdngd
2. Click "Edge Functions"
3. Click "Logs"
4. Look for error messages

### Issue: "No issues found"
**Solution:** This might be correct! If files match perfectly, there won't be issues.
Try uploading files with intentional discrepancies to test.

---

## 💡 Sample Test Data

Create these sample files for testing:

### Sample Deck (PPTX)
```
Slide 1: Title
"Q4 2025 Financial Results"

Slide 2: Revenue
"Total Revenue: $1.2M"
"Growth Rate: 15%"

Slide 3: Expenses
"Operating Expenses: $800K"
"Net Income: $400K"
```

### Sample Excel (Source of Truth)
```
Sheet: Financials
Row 1: Metric          | Value
Row 2: Total Revenue   | $1.5M      (intentional mismatch!)
Row 3: Growth Rate     | 15%
Row 4: Operating Exp   | $800K
Row 5: Net Income      | $700K      (intentional mismatch!)
```

**Expected Result:** AI should detect 2 critical issues (Revenue and Net Income)

---

## 🎉 Success Criteria

Your service is working if:
- ✅ Audit creates successfully
- ✅ Status progresses through stages
- ✅ Issues are detected
- ✅ Issues have correct severity levels
- ✅ Source details show file/sheet/cell info
- ✅ Resolve/ignore actions work
- ✅ UI displays everything correctly

---

## 📞 Need Help?

**Check logs:**
- Supabase: https://app.supabase.com/project/wezcqjrjmzjggnswdngd/logs
- Browser Console: F12 → Console tab

**Common issues:**
- File URLs must be publicly accessible
- Files must be actual PPTX/XLSX (not Google Docs links)
- Gemini API has rate limits (shouldn't be an issue on paid plan)

---

## 🚀 Ready to Test?

**Run your first audit now!**

1. Upload your test files to Google Drive/Dropbox
2. Get public sharing links
3. Go to https://ferry-record-95254599.figma.site/
4. Click "Automated Auditor"
5. Paste the URLs
6. Click "Run Audit"
7. Watch the magic happen! ✨

---

**Good luck! 🎉**
