# Automated Auditor API - Python Backend

FastAPI backend for Financial Audit Agent (PPTX/PDF vs XLSX/CSV).

## Setup

1. **Install dependencies:**
```bash
pip install -r requirements.txt
```

2. **Set environment variable:**
```bash
export GEMINI_API_KEY=your_key_here
```

3. **Run the server:**
```bash
python main.py
```

Server will start at `http://localhost:8000`

## API Documentation

Once running, visit:
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## Endpoints

### Create Audit
```bash
POST /audits
{
  "user_file_url": "https://...",
  "source_file_url": "https://...",
  "instructions": "Optional instructions"
}
```

### Check Status
```bash
GET /audits/{audit_id}/status
```

### List Issues
```bash
GET /audits/{audit_id}/issues
```

### Get Issue Detail
```bash
GET /audits/{audit_id}/issues/{issue_id}
```

### Resolve Issue
```bash
PATCH /audits/{audit_id}/issues/{issue_id}/resolve
{
  "resolved_by": "username"
}
```

### Ignore Issue
```bash
PATCH /audits/{audit_id}/issues/{issue_id}/ignore
```

### Rerun Audit
```bash
POST /audits/{audit_id}/rerun
{
  "user_file_url": "https://...",
  "source_file_url": "https://...",
  "instructions": "Updated instructions"
}
```

## Deployment

### Docker
```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Google Cloud Run
```bash
gcloud run deploy automated-auditor \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_key_here
```

## File Processing

The backend supports:
- **PPTX:** python-pptx library
- **PDF:** pdfplumber library  
- **XLSX:** pandas + openpyxl
- **CSV:** pandas

## Next Steps

1. Implement background task processing (Celery/Redis)
2. Add Google Cloud Storage integration
3. Implement file extraction logic
4. Add database (PostgreSQL/Supabase)
5. Set up authentication
