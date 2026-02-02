import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import * as fileProcessor from "./file_processor.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

// Simple auth middleware - just check if Authorization header exists
app.use("/make-server-7e7b7057/*", async (c, next) => {
  const authHeader = c.req.header("Authorization");

  // Allow requests with Authorization header
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return await next();
  }

  // For now, return a friendly error
  return c.json({
    code: 401,
    message: "Missing authorization header",
    hint: "Include 'Authorization: Bearer YOUR_ANON_KEY' header"
  }, 401);
});

// Health check endpoint
app.get("/make-server-7e7b7057/health", (c) => {
  return c.json({ status: "ok" });
});

// Audit comparison endpoint
app.post("/make-server-7e7b7057/run-audit", async (c) => {
  try {
    const body = await c.req.json();
    const {
      yourFileContent,
      sourceFileContent,
      yourFileIsBase64,
      sourceFileIsBase64,
      instruction,
      yourFileName,
      sourceFileName,
      auditRequest,
    } = body;

    // Check if we have structured audit request or traditional file comparison
    const isStructuredAudit = auditRequest && auditRequest.comparison_units;

    if (!isStructuredAudit && (!yourFileContent || !sourceFileContent)) {
      return c.json({ error: "Both files are required" }, 400);
    }

    let resolvedYourContent = yourFileContent;
    let resolvedSourceContent = sourceFileContent;

    if (!isStructuredAudit) {
      if (yourFileIsBase64 && yourFileContent) {
        try {
          resolvedYourContent = await fileProcessor.extractTextFromBase64(
            yourFileContent,
            yourFileName || "document"
          );
        } catch (err) {
          console.log("Base64 extraction failed for your file:", err);
          return c.json({ error: "Failed to process uploaded file" }, 400);
        }
      }
      if (sourceFileIsBase64 && sourceFileContent) {
        try {
          resolvedSourceContent = await fileProcessor.extractTextFromBase64(
            sourceFileContent,
            sourceFileName || "source"
          );
        } catch (err) {
          console.log("Base64 extraction failed for source file:", err);
          return c.json({ error: "Failed to process source file" }, 400);
        }
      }
    }

    // Get Gemini API key from environment or use provided key
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY") || "AIzaSyAXPaXvyPQuN3ntxE5DDc5W53TmtRC-qEM";
    if (!geminiApiKey) {
      console.log("Error: GEMINI_API_KEY not found in environment");
      return c.json({ error: "Gemini API key not configured" }, 500);
    }

    let systemPrompt = "";
    let userPrompt = "";

    if (isStructuredAudit) {
      // Structured audit using comparison_units schema
      systemPrompt = `You are a professional financial auditor. You will receive a structured audit request with comparison units that contain:
- Deck data (from presentations/decks) with values, slide numbers, and context
- Source data (from financial models/spreadsheets) with values, file references, and cell locations
- Tolerance levels for acceptable variance

Your task is to analyze each comparison unit and return a JSON response with the following structure:

{
  "issues": [
    {
      "severity": "CRITICAL" | "WARNING" | "SUCCESS",
      "title": "Short title of the issue",
      "description": "Explanation of why this is an issue",
      "hover_summary": "Brief summary for tooltip",
      "source_details": {
        "file_name": "Source file name",
        "sheet_name": "Sheet name",
        "cell_reference": "Cell reference like G42"
      },
      "slide_reference": {
        "slide_number": 5,
        "slide_title": "Slide title"
      },
      "deck_value": "Value from deck",
      "source_value": "Value from source",
      "variance": "Calculated variance",
      "recommended_action": "Action to resolve"
    }
  ],
  "summary": {
    "total_issues": 0,
    "critical_count": 0,
    "warning_count": 0,
    "success_count": 0,
    "summary_text": "Executive summary",
    "overall_status": "pass" | "fail" | "needs_review"
  }
}

CRITICAL INSTRUCTIONS:
- You must output ONLY valid JSON in raw format
- Do NOT include markdown code blocks (no \`\`\`json)
- Do NOT include any conversational text or explanations
- Do NOT add any text before or after the JSON
- Return ONLY the JSON object starting with { and ending with }`;

      userPrompt = `Audit this structured comparison request and return JSON:

${JSON.stringify(auditRequest, null, 2)}

${instruction ? `Additional Instructions: ${instruction}` : ''}`;
    } else {
      // Traditional file comparison
      systemPrompt = `You are a professional financial auditor. Analyze documents and return a JSON response with this exact structure:

{
  "issues": [
    {
      "severity": "CRITICAL" | "WARNING" | "SUCCESS",
      "title": "Short issue title",
      "description": "Detailed description of the issue",
      "location": "Where the issue was found"
    }
  ],
  "summary": {
    "total_issues": 0,
    "critical_count": 0,
    "warning_count": 0,
    "success_count": 0,
    "summary_text": "Executive summary",
    "overall_status": "pass" | "fail" | "needs_review"
  }
}

IMPORTANT: Return ONLY valid JSON. Do not include markdown code blocks, explanations, or any text outside the JSON structure.`;

      userPrompt = `Audit and compare these documents, returning JSON only:

**Document 1 (${yourFileName}):**
${resolvedYourContent}

**Document 2 (${sourceFileName}):**
${resolvedSourceContent}

${instruction ? `Additional Instructions: ${instruction}` : ''}`;
    }

    const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

    console.log("Calling Gemini API for audit comparison...");

    // Call Gemini API - Production Setup
    // Using gemini-1.5-flash (newer model for v1beta API)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: fullPrompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 8000,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.log(`Gemini API error: ${response.status} - ${JSON.stringify(errorData)}`);

      // Provide more specific error messages based on status code
      let errorMessage = 'Gemini API request failed';

      if (response.status === 429) {
        errorMessage = 'Rate limit exceeded. Please wait a moment and try again, or check your Gemini API quota at https://aistudio.google.com/';
      } else if (response.status === 401 || response.status === 403) {
        errorMessage = 'Invalid Gemini API key. Please check your API key configuration at https://aistudio.google.com/app/apikey';
      } else if (response.status === 400) {
        errorMessage = `Bad request: ${errorData.error?.message || 'Invalid request format'}`;
      } else if (response.status === 500) {
        errorMessage = 'Gemini server error. Please try again in a moment.';
      } else if (errorData.error?.message) {
        errorMessage = `Gemini error: ${errorData.error.message}`;
      } else {
        errorMessage = `Gemini API error: ${response.status}`;
      }

      return c.json({ error: errorMessage, details: errorData }, response.status);
    }

    const data = await response.json();

    console.log("Gemini API response received successfully");

    // Check if we got function calls (expected) or text (error case)
    const candidate = data.candidates?.[0];
    const parts = candidate?.content?.parts || [];

    let issues: Array<any> = [];
    let auditSummary: any = null;
    let auditReport = "";

    // Process each part of the response
    for (const part of parts) {
      // Handle function calls (structured output from paid tier)
      if (part.functionCall) {
        console.log(`Received function call: ${part.functionCall.name}`);
        if (part.functionCall.name === "report_audit_issue") {
          const args = part.functionCall.args;
          issues.push({
            severity: args.severity,
            title: args.title,
            description: args.description,
            hover_summary: args.hover_summary,
            source_details: args.source_details,
            slide_reference: args.slide_reference,
            deck_value: args.deck_value,
            source_value: args.source_value,
            variance: args.variance,
            recommended_action: args.recommended_action,
          });
        }
      }
      // Handle text responses (fallback)
      else if (part.text) {
        console.log("Received text response from Gemini");
        const textContent = part.text;
        auditReport = textContent;

        // Try to parse as JSON first
        try {
          const jsonText = stripMarkdownCodeBlocks(textContent);
          const parsed = JSON.parse(jsonText);

          if (parsed.issues && Array.isArray(parsed.issues)) {
            console.log(`Successfully parsed JSON with ${parsed.issues.length} issues`);
            issues = parsed.issues
              .map((i: any, idx: number) => normalizeIssue(i, idx))
              .filter(Boolean);
            auditSummary = parsed.summary || null;
          } else {
            console.log("JSON parsed but no issues array found, falling back to text parsing");
            issues = parseAuditReport(textContent);
          }
        } catch (parseError) {
          console.log(`JSON parsing failed: ${parseError.message}, falling back to text parsing`);
          issues = parseAuditReport(textContent);
        }
      }
    }

    // Generate summary from issues if we got function calls
    if (issues.length > 0 && !auditSummary) {
      const criticalCount = issues.filter(i => i.severity === 'CRITICAL').length;
      const warningCount = issues.filter(i => i.severity === 'WARNING').length;
      const successCount = issues.filter(i => i.severity === 'SUCCESS').length;

      auditSummary = {
        total_issues: issues.length,
        critical_count: criticalCount,
        warning_count: warningCount,
        success_count: successCount,
        overall_status: criticalCount > 0 ? 'fail' : (warningCount > 0 ? 'needs_review' : 'pass'),
        summary_text: `Found ${issues.length} total issue(s): ${criticalCount} critical, ${warningCount} warnings, ${successCount} successful validations.`
      };
    }

    // If we got function calls but no text summary, generate a report from the structured data
    if (issues.length > 0 && !auditReport) {
      auditReport = generateReportFromIssues(issues, auditSummary);
    }

    // Handle case where model returned only text (treat as exception)
    if (issues.length === 0 && auditReport) {
      console.log("Exception: Model did not use function calling. Returning text as fallback.");
      issues = parseAuditReport(auditReport);
    }

    // Normalize all issues to ensure consistent schema
    issues = issues.map((i, idx) => normalizeIssue(i, idx)).filter(Boolean);

    // Save audit to history
    const auditId = crypto.randomUUID();
    const auditData = {
      id: auditId,
      timestamp: new Date().toISOString(),
      yourFileName,
      sourceFileName,
      instruction,
      report: auditReport,
      issues,
    };

    // Store in KV store
    await kv.set(`audit:${auditId}`, auditData);

    console.log(`Audit completed successfully: ${auditId}`);

    return c.json({
      success: true,
      auditId,
      report: auditReport,
      issues,
    });
  } catch (error) {
    console.log(`Error in audit comparison: ${error.message}`);
    return c.json({ error: `Audit comparison failed: ${error.message}` }, 500);
  }
});

// Get audit history
app.get("/make-server-7e7b7057/audit-history", async (c) => {
  try {
    const audits = await kv.getByPrefix("audit:");

    // Sort by timestamp (newest first)
    const sortedAudits = audits.sort((a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return c.json({ success: true, audits: sortedAudits });
  } catch (error) {
    console.log(`Error fetching audit history: ${error.message}`);
    return c.json({ error: `Failed to fetch audit history: ${error.message}` }, 500);
  }
});

// Get specific audit
app.get("/make-server-7e7b7057/audit/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const audit = await kv.get(`audit:${id}`);

    if (!audit) {
      return c.json({ error: "Audit not found" }, 404);
    }

    return c.json({ success: true, audit });
  } catch (error) {
    console.log(`Error fetching audit: ${error.message}`);
    return c.json({ error: `Failed to fetch audit: ${error.message}` }, 500);
  }
});

// ==================== OpenAPI Spec Endpoints ====================

// POST /audits - Create a new audit
app.post("/make-server-7e7b7057/audits", async (c) => {
  try {
    const body = await c.req.json();
    const { user_file_url, source_file_url, instructions } = body;

    if (!user_file_url || !source_file_url) {
      return c.json({ error: "Both user_file_url and source_file_url are required" }, 400);
    }

    // Create audit ID
    const auditId = crypto.randomUUID();

    // Store initial audit state
    const auditData = {
      id: auditId,
      status: "processing",
      progress_pct: 0,
      user_file_url,
      source_file_url,
      instructions,
      created_at: new Date().toISOString(),
      issues: [],
    };

    await kv.set(`audit:${auditId}`, auditData);

    console.log(`Audit created: ${auditId}`);
    console.log(`Starting file processing...`);

    // Process files in background (non-blocking)
    processAuditAsync(auditId, user_file_url, source_file_url, instructions);

    return c.json({
      audit_id: auditId,
      status: "processing"
    });
  } catch (error) {
    console.log(`Error creating audit: ${error.message}`);
    return c.json({ error: `Failed to create audit: ${error.message}` }, 500);
  }
});

// Background processing function
async function processAuditAsync(
  auditId: string,
  userFileUrl: string,
  sourceFileUrl: string,
  instructions: string
) {
  try {
    console.log(`[${auditId}] Processing audit in background...`);

    // Update progress: downloading files
    let audit = await kv.get(`audit:${auditId}`);
    audit.progress_pct = 10;
    audit.status = "downloading_files";
    await kv.set(`audit:${auditId}`, audit);

    // Step 1: Process user file (deck)
    console.log(`[${auditId}] Downloading and processing user file...`);
    const deckData = await fileProcessor.processFile(userFileUrl, 'pptx');

    audit = await kv.get(`audit:${auditId}`);
    audit.progress_pct = 30;
    audit.status = "processing_user_file";
    await kv.set(`audit:${auditId}`, audit);

    // Step 2: Process source file (Excel model)
    console.log(`[${auditId}] Downloading and processing source file...`);
    const sourceData = await fileProcessor.processFile(sourceFileUrl, 'xlsx');

    audit = await kv.get(`audit:${auditId}`);
    audit.progress_pct = 50;
    audit.status = "building_comparison";
    await kv.set(`audit:${auditId}`, audit);

    // Step 3: Build comparison units
    console.log(`[${auditId}] Building comparison units...`);
    const comparisonRequest = fileProcessor.buildComparisonUnits(deckData, sourceData);

    audit = await kv.get(`audit:${auditId}`);
    audit.progress_pct = 60;
    audit.status = "running_ai_analysis";
    await kv.set(`audit:${auditId}`, audit);

    // Step 4: Call Gemini API for analysis
    console.log(`[${auditId}] Running AI analysis...`);
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY") || "AIzaSyAXPaXvyPQuN3ntxE5DDc5W53TmtRC-qEM";
    if (!geminiApiKey) {
      throw new Error("Gemini API key not configured");
    }

    const systemPrompt = `You are a professional financial auditor. You will receive a structured audit request with comparison units that contain:
- Deck data (from presentations/decks) with values, slide numbers, and context
- Source data (from financial models/spreadsheets) with values, file references, and cell locations
- Tolerance levels for acceptable variance

Your task is to analyze each comparison unit and return a JSON response with the following structure:

{
  "issues": [
    {
      "id": "unique-id",
      "severity": "CRITICAL" | "WARNING" | "SUCCESS",
      "title": "Short title of the issue",
      "description": "Explanation of why this is an issue",
      "hover_summary": "Brief summary for tooltip",
      "source_details": {
        "file_name": "Source file name",
        "sheet_name": "Sheet name",
        "cell_reference": "Cell reference like G42"
      },
      "slide_reference": {
        "slide_number": 5,
        "slide_title": "Slide title"
      },
      "deck_value": "Value from deck",
      "source_value": "Value from source",
      "variance": "Calculated variance",
      "recommended_action": "Action to resolve"
    }
  ],
  "summary": {
    "total_issues": 0,
    "critical_count": 0,
    "warning_count": 0,
    "success_count": 0,
    "summary_text": "Executive summary",
    "overall_status": "pass" | "fail" | "needs_review"
  }
}

CRITICAL INSTRUCTIONS:
- You must output ONLY valid JSON in raw format
- Do NOT include markdown code blocks (no \`\`\`json)
- Do NOT include any conversational text or explanations
- Do NOT add any text before or after the JSON
- Return ONLY the JSON object starting with { and ending with }
- For each comparison unit, check if values match within tolerance
- Mark as SUCCESS if values match, WARNING if close but outside tolerance, CRITICAL if significantly different`;

    const userPrompt = `Audit this structured comparison request and return JSON:

${JSON.stringify(comparisonRequest, null, 2)}

${instructions ? `Additional Instructions: ${instructions}` : ''}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${systemPrompt}\n\n${userPrompt}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 8000,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const candidate = data.candidates?.[0];
    const parts = candidate?.content?.parts || [];

    let issues: Array<any> = [];
    let auditSummary: any = null;

    // Parse response
    for (const part of parts) {
      if (part.text) {
        const textContent = part.text;

        try {
          let jsonText = textContent.trim();
          if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?$/g, '');
          } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\n?/g, '').replace(/```\n?$/g, '');
          }

          const parsed = JSON.parse(jsonText);

          if (parsed.issues && Array.isArray(parsed.issues)) {
            issues = parsed.issues.map((issue: any, index: number) => ({
              ...issue,
              id: issue.id || `issue_${index}`,
              status: 'open',
              created_at: new Date().toISOString()
            }));
            auditSummary = parsed.summary || null;
          }
        } catch (parseError) {
          console.log(`[${auditId}] JSON parsing failed:`, parseError);
          // Create fallback issue
          issues = [{
            id: 'issue_0',
            severity: 'WARNING',
            title: 'Analysis completed with warnings',
            description: 'AI analysis completed but results may need review',
            status: 'open',
            created_at: new Date().toISOString()
          }];
        }
      }
    }

    // Generate summary if not provided
    if (!auditSummary && issues.length > 0) {
      const criticalCount = issues.filter(i => i.severity === 'CRITICAL').length;
      const warningCount = issues.filter(i => i.severity === 'WARNING').length;
      const successCount = issues.filter(i => i.severity === 'SUCCESS').length;

      auditSummary = {
        total_issues: issues.length,
        critical_count: criticalCount,
        warning_count: warningCount,
        success_count: successCount,
        overall_status: criticalCount > 0 ? 'fail' : (warningCount > 0 ? 'needs_review' : 'pass'),
        summary_text: `Found ${issues.length} total issue(s): ${criticalCount} critical, ${warningCount} warnings, ${successCount} successful validations.`
      };
    }

    // Update audit with results
    audit = await kv.get(`audit:${auditId}`);
    audit.status = "completed";
    audit.progress_pct = 100;
    audit.completed_at = new Date().toISOString();
    audit.issues = issues;
    audit.summary = auditSummary;
    audit.deck_data = deckData;
    audit.source_data = sourceData;
    await kv.set(`audit:${auditId}`, audit);

    console.log(`[${auditId}] Audit completed successfully with ${issues.length} issues`);
  } catch (error) {
    console.error(`[${auditId}] Audit processing failed:`, error);

    // Update audit with error
    const audit = await kv.get(`audit:${auditId}`);
    audit.status = "failed";
    audit.error = error.message;
    audit.failed_at = new Date().toISOString();
    await kv.set(`audit:${auditId}`, audit);
  }
}

// GET /audits/{audit_id}/status - Check audit status
app.get("/make-server-7e7b7057/audits/:audit_id/status", async (c) => {
  try {
    const auditId = c.req.param("audit_id");
    const audit = await kv.get(`audit:${auditId}`);

    if (!audit) {
      return c.json({ error: "Audit not found" }, 404);
    }

    return c.json({
      audit_id: auditId,
      status: audit.status || "completed",
      progress_pct: audit.progress_pct || 100
    });
  } catch (error) {
    console.log(`Error fetching audit status: ${error.message}`);
    return c.json({ error: `Failed to fetch audit status: ${error.message}` }, 500);
  }
});

// GET /audits/{audit_id}/issues - List all issues
app.get("/make-server-7e7b7057/audits/:audit_id/issues", async (c) => {
  try {
    const auditId = c.req.param("audit_id");
    const audit = await kv.get(`audit:${auditId}`);

    if (!audit) {
      return c.json({ error: "Audit not found" }, 404);
    }

    const issues = audit.issues || [];

    // Calculate summary stats
    const criticalCount = issues.filter(i => i.severity === 'CRITICAL' && i.status !== 'resolved' && i.status !== 'ignored').length;
    const warningCount = issues.filter(i => i.severity === 'WARNING' && i.status !== 'resolved' && i.status !== 'ignored').length;
    const successCount = issues.filter(i => i.severity === 'SUCCESS' && i.status !== 'resolved' && i.status !== 'ignored').length;
    const resolvedCount = issues.filter(i => i.status === 'resolved').length;

    // Group issues by slide
    const slideStats = {};
    issues.forEach(issue => {
      if (issue.slide_reference?.slide_number) {
        const slideNum = issue.slide_reference.slide_number;
        if (!slideStats[slideNum]) {
          slideStats[slideNum] = 0;
        }
        if (issue.status !== 'resolved' && issue.status !== 'ignored') {
          slideStats[slideNum]++;
        }
      }
    });

    const slides = Object.entries(slideStats).map(([slide_number, issue_count]) => ({
      slide_number: parseInt(slide_number),
      issue_count
    }));

    // Format issues for list view
    const formattedIssues = issues.map((issue, index) => ({
      issue_id: issue.id || `issue_${index}`,
      slide_number: issue.slide_reference?.slide_number || 0,
      severity: issue.status === 'resolved' ? 'RESOLVED' : issue.severity,
      title: issue.title,
      hover_summary: issue.hover_summary || issue.description?.substring(0, 100)
    }));

    return c.json({
      audit_id: auditId,
      summary: {
        total_issues: issues.length - resolvedCount,
        critical: criticalCount,
        warning: warningCount,
        success: successCount,
        resolved: resolvedCount
      },
      slides,
      issues: formattedIssues
    });
  } catch (error) {
    console.log(`Error fetching audit issues: ${error.message}`);
    return c.json({ error: `Failed to fetch audit issues: ${error.message}` }, 500);
  }
});

// GET /audits/{audit_id}/issues/{issue_id} - Get issue details
app.get("/make-server-7e7b7057/audits/:audit_id/issues/:issue_id", async (c) => {
  try {
    const auditId = c.req.param("audit_id");
    const issueId = c.req.param("issue_id");

    const audit = await kv.get(`audit:${auditId}`);

    if (!audit) {
      return c.json({ error: "Audit not found" }, 404);
    }

    const issue = audit.issues?.find(i => (i.id || `issue_${audit.issues.indexOf(i)}`) === issueId);

    if (!issue) {
      return c.json({ error: "Issue not found" }, 404);
    }

    // Format detailed issue response
    const detailedIssue = {
      issue_id: issue.id || issueId,
      slide_number: issue.slide_reference?.slide_number || 0,
      severity: issue.status === 'resolved' ? 'RESOLVED' : issue.severity,
      title: issue.title,
      hover_summary: issue.hover_summary || issue.description?.substring(0, 100),
      user_file_value: issue.deck_value || "",
      source_file_value: issue.source_value || "",
      mismatch_pct: issue.variance ? parseFloat(issue.variance) : 0,
      reason: issue.description,
      source_details: {
        file: issue.source_details?.file_name || "",
        sheet: issue.source_details?.sheet_name || "",
        cell: issue.source_details?.cell_reference || ""
      },
      activity_log: issue.activity_log || [
        {
          timestamp: audit.created_at || new Date().toISOString(),
          message: "Issue detected during audit"
        }
      ]
    };

    return c.json(detailedIssue);
  } catch (error) {
    console.log(`Error fetching issue detail: ${error.message}`);
    return c.json({ error: `Failed to fetch issue detail: ${error.message}` }, 500);
  }
});

// PATCH /audits/{audit_id}/issues/{issue_id}/resolve - Resolve issue
app.patch("/make-server-7e7b7057/audits/:audit_id/issues/:issue_id/resolve", async (c) => {
  try {
    const auditId = c.req.param("audit_id");
    const issueId = c.req.param("issue_id");
    const body = await c.req.json();
    const { resolved_by } = body;

    const audit = await kv.get(`audit:${auditId}`);

    if (!audit) {
      return c.json({ error: "Audit not found" }, 404);
    }

    const issues = audit.issues || [];
    const issueIndex = issues.findIndex(i => (i.id || `issue_${issues.indexOf(i)}`) === issueId);

    if (issueIndex === -1) {
      return c.json({ error: "Issue not found" }, 404);
    }

    // Update issue status
    issues[issueIndex].status = 'resolved';
    issues[issueIndex].resolved_by = resolved_by;
    issues[issueIndex].resolved_at = new Date().toISOString();

    // Add to activity log
    if (!issues[issueIndex].activity_log) {
      issues[issueIndex].activity_log = [];
    }
    issues[issueIndex].activity_log.push({
      timestamp: new Date().toISOString(),
      message: `Issue resolved${resolved_by ? ` by ${resolved_by}` : ''}`
    });

    audit.issues = issues;
    await kv.set(`audit:${auditId}`, audit);

    console.log(`Issue resolved: ${issueId} in audit ${auditId}`);

    return c.json({ success: true, message: "Issue marked as resolved" });
  } catch (error) {
    console.log(`Error resolving issue: ${error.message}`);
    return c.json({ error: `Failed to resolve issue: ${error.message}` }, 500);
  }
});

// PATCH /audits/{audit_id}/issues/{issue_id}/ignore - Ignore issue
app.patch("/make-server-7e7b7057/audits/:audit_id/issues/:issue_id/ignore", async (c) => {
  try {
    const auditId = c.req.param("audit_id");
    const issueId = c.req.param("issue_id");

    const audit = await kv.get(`audit:${auditId}`);

    if (!audit) {
      return c.json({ error: "Audit not found" }, 404);
    }

    const issues = audit.issues || [];
    const issueIndex = issues.findIndex(i => (i.id || `issue_${issues.indexOf(i)}`) === issueId);

    if (issueIndex === -1) {
      return c.json({ error: "Issue not found" }, 404);
    }

    // Update issue status
    issues[issueIndex].status = 'ignored';
    issues[issueIndex].ignored_at = new Date().toISOString();

    // Add to activity log
    if (!issues[issueIndex].activity_log) {
      issues[issueIndex].activity_log = [];
    }
    issues[issueIndex].activity_log.push({
      timestamp: new Date().toISOString(),
      message: "Issue ignored"
    });

    audit.issues = issues;
    await kv.set(`audit:${auditId}`, audit);

    console.log(`Issue ignored: ${issueId} in audit ${auditId}`);

    return c.json({ success: true, message: "Issue marked as ignored" });
  } catch (error) {
    console.log(`Error ignoring issue: ${error.message}`);
    return c.json({ error: `Failed to ignore issue: ${error.message}` }, 500);
  }
});

// POST /audits/{audit_id}/rerun - Rerun audit
app.post("/make-server-7e7b7057/audits/:audit_id/rerun", async (c) => {
  try {
    const auditId = c.req.param("audit_id");
    const body = await c.req.json();
    const { user_file_url, source_file_url, instructions } = body;

    const audit = await kv.get(`audit:${auditId}`);

    if (!audit) {
      return c.json({ error: "Audit not found" }, 404);
    }

    // Update audit with new file URLs if provided
    if (user_file_url) audit.user_file_url = user_file_url;
    if (source_file_url) audit.source_file_url = source_file_url;
    if (instructions) audit.instructions = instructions;

    // Reset status
    audit.status = "processing";
    audit.progress_pct = 0;
    audit.rerun_at = new Date().toISOString();

    await kv.set(`audit:${auditId}`, audit);

    // TODO: Trigger background reprocessing here

    console.log(`Audit rerun triggered: ${auditId}`);

    return c.json({
      status: "processing"
    });
  } catch (error) {
    console.log(`Error rerunning audit: ${error.message}`);
    return c.json({ error: `Failed to rerun audit: ${error.message}` }, 500);
  }
});

// Normalize severity to CRITICAL | WARNING | SUCCESS
const VALID_SEVERITIES = ['CRITICAL', 'WARNING', 'SUCCESS'];
function normalizeSeverity(s: string): string {
  const upper = (s || 'WARNING').toString().toUpperCase();
  return VALID_SEVERITIES.includes(upper) ? upper : 'WARNING';
}

// Normalize a single issue to match UI schema
function normalizeIssue(issue: any, index: number): any {
  if (!issue || typeof issue !== 'object') return null;
  return {
    severity: normalizeSeverity(issue.severity || issue.type),
    title: issue.title || issue.description?.substring(0, 50) || `Issue ${index + 1}`,
    description: issue.description || issue.title || '',
    hover_summary: issue.hover_summary || issue.description?.substring(0, 100),
    slide_reference: issue.slide_reference || { slide_number: issue.slide_number || 0 },
    deck_value: issue.deck_value || '',
    source_value: issue.source_value || '',
    variance: issue.variance || '',
    recommended_action: issue.recommended_action || issue.recommendation || '',
    source_details: issue.source_details || {},
  };
}

// Strip markdown code blocks from JSON string
function stripMarkdownCodeBlocks(text: string): string {
  let cleaned = text.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*\n?/i, "").replace(/\n?```\s*$/g, "");
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonMatch) cleaned = jsonMatch[0];
  return cleaned.trim();
}

// Helper function to parse audit report - returns issues matching UI schema
function parseAuditReport(report: string) {
  const issues: Array<{
    severity: string;
    title: string;
    description: string;
    hover_summary?: string;
    slide_reference?: { slide_number: number; slide_title?: string };
    deck_value?: string;
    source_value?: string;
    variance?: string;
    recommended_action?: string;
    source_details?: { file_name?: string; sheet_name?: string; cell_reference?: string };
  }> = [];

  const lines = report.split('\n');
  let currentSeverity = 'WARNING';

  for (const line of lines) {
    const lowerLine = line.toLowerCase();

    if (lowerLine.includes('critical') || lowerLine.includes('**critical')) {
      currentSeverity = 'CRITICAL';
    } else if (lowerLine.includes('warning') || lowerLine.includes('**warning')) {
      currentSeverity = 'WARNING';
    } else if (lowerLine.includes('success') || lowerLine.includes('**success')) {
      currentSeverity = 'SUCCESS';
    }

    if (line.trim().match(/^[-*•]\s+/) || line.trim().match(/^\d+\.\s+/)) {
      const desc = line.trim().replace(/^[-*•]\s+/, '').replace(/^\d+\.\s+/, '');
      const title = desc.length > 50 ? desc.substring(0, 47) + '...' : desc;
      issues.push({
        severity: currentSeverity,
        title,
        description: desc,
        hover_summary: desc.substring(0, 100),
        slide_reference: { slide_number: 0 },
        deck_value: '',
        source_value: '',
        variance: '',
        recommended_action: '',
      });
    }
  }

  return issues;
}

// Helper function to generate report from issues
function generateReportFromIssues(issues: Array<any>, summary: any) {
  let report = "";

  if (summary) {
    report += `**Executive Summary:**
- Total Issues: ${summary.total_issues}
- Critical Issues: ${summary.critical_count}
- Warnings: ${summary.warning_count}
- Success: ${summary.success_count}
- Overall Status: ${summary.overall_status}
- Summary Text: ${summary.summary_text}

`;
  }

  report += `**Detailed Findings:**

`;

  for (const issue of issues) {
    const severity = (issue.severity || issue.type || 'WARNING').toUpperCase();
    const title = issue.title || issue.description?.substring(0, 50) || 'Issue';
    report += `**Severity:** ${severity}
**Title:** ${title}
**Description:** ${issue.description || 'N/A'}
**Location:** ${issue.source_details?.cell_reference || issue.location || 'N/A'}
**Deck Value:** ${issue.deck_value || 'N/A'}
**Source Value:** ${issue.source_value || 'N/A'}
**Variance:** ${issue.variance || 'N/A'}
**Recommendation:** ${issue.recommended_action || issue.recommendation || 'N/A'}

`;
  }

  return report;
}

Deno.serve(app.fetch);