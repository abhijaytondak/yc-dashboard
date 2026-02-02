# UI-to-Model Mapping Table

## Overview
This document maps Gemini AI function call parameters to UI components in the Automated Auditor dashboard.

---

## Mapping Table

| Figma UI Element | Model JSON Key (report_audit_issue.args) | Example Value | Component |
|-----------------|------------------------------------------|---------------|-----------|
| **Alert Badge Color** | `severity` | `"CRITICAL"` (Red)<br>`"WARNING"` (Yellow)<br>`"SUCCESS"` (Green) | IssueCard badge |
| **Main Heading** | `title` | `"Revenue Mismatch Detected"` | IssueCard title |
| **The "Why" Text** | `details.difference_reason` | `"Deck value $1.25M exceeds source value $1.15M by $100K (8.7% variance)"` | IssueCard description |
| **Hover Tooltip** | `hover_summary` | `"Q4 revenue variance exceeds 1% tolerance threshold"` | Tooltip on hover |
| **Source Link** | `source_details.file_name` +<br>`source_details.sheet_name` +<br>`source_details.cell_reference` | `"Financial_Model_v2.xlsx → P&L_Actuals → G42"` | Clickable link button |
| **Slide Preview Link** | `slide_reference.slide_number` +<br>`slide_reference.slide_title` | `"Slide 4 - Quarterly Performance Overview"` | Clickable slide button |
| **Deck Value** | `deck_value` | `"$1,250,000"` | Value grid display |
| **Source Value** | `source_value` | `"$1,150,000"` | Value grid display |
| **Variance** | `variance` | `"+$100,000 (+8.7%)"` | Value grid display (colored) |
| **CTA Button** | `recommended_action` | `"Update deck to match source"` | Action button |

---

## Complete Function Schema

### `report_audit_issue`
```typescript
{
  severity: "CRITICAL" | "WARNING" | "SUCCESS",
  title: string,
  details: {
    difference_reason: string
  },
  hover_summary?: string,
  source_details?: {
    file_name?: string,
    sheet_name?: string,
    cell_reference?: string
  },
  slide_reference?: {
    slide_number?: number,
    slide_title?: string
  },
  deck_value?: string,
  source_value?: string,
  variance?: string,
  recommended_action?: string
}
```

---

## Example Function Call

```json
{
  "name": "report_audit_issue",
  "args": {
    "severity": "CRITICAL",
    "title": "Net Revenue Q4 Mismatch",
    "details": {
      "difference_reason": "The presentation shows $1.25M while the financial model shows $1.15M, creating a $100K discrepancy (8.7% variance). This exceeds the acceptable 1% tolerance."
    },
    "hover_summary": "Revenue mismatch exceeds tolerance by 7.7%",
    "source_details": {
      "file_name": "Financial_Model_v2.xlsx",
      "sheet_name": "P&L_Actuals",
      "cell_reference": "G42"
    },
    "slide_reference": {
      "slide_number": 4,
      "slide_title": "Quarterly Performance Overview"
    },
    "deck_value": "$1,250,000",
    "source_value": "$1,150,000",
    "variance": "+$100,000 (+8.7%)",
    "recommended_action": "Update slide 4 to reflect actual Q4 revenue of $1.15M"
  }
}
```

---

## UI Component Breakdown

### IssueCard Component
**Location:** `/components/IssueCard.tsx`

**Visual Structure:**
```
┌─────────────────────────────────────────────┐
│ 🔴 [CRITICAL Badge]                         │  ← severity
│ Title: Net Revenue Q4 Mismatch              │  ← title
│ Why: The presentation shows $1.25M...       │  ← details.difference_reason
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ Deck: $1.25M | Source: $1.15M | Var: +8.7% │ ← deck_value, source_value, variance
│ └─────────────────────────────────────────┘ │
│                                             │
│ [📄 Financial_Model_v2.xlsx → G42] 🔗       │  ← source_details
│ [📊 Slide 4 - Q Performance Overview] 🔗    │  ← slide_reference
│                                             │
│ [Update slide 4 to reflect actual Q4 revenue] ← recommended_action
└─────────────────────────────────────────────┘
      ↑
   Hover shows: "Revenue mismatch exceeds tolerance by 7.7%"
   (hover_summary)
```

---

## Color Coding

### Severity Colors
- **CRITICAL**: Red (`#ef4444`)
  - Border: `border-[#ef4444]`
  - Background: `bg-[#fef2f2]`
  - Text: `text-[#ef4444]`

- **WARNING**: Yellow/Orange (`#f59e0b`)
  - Border: `border-[#f59e0b]`
  - Background: `bg-[#fef3c7]`
  - Text: `text-[#f59e0b]`

- **SUCCESS**: Green (`#22c55e`)
  - Border: `border-[#22c55e]`
  - Background: `bg-[#f0fdf4]`
  - Text: `text-[#22c55e]`

---

## Interactive Elements

### Clickable Links
1. **Source Link** - Opens source file at specific cell
   - Console logs: `Navigate to source:` + `source_details`
   - In production: Opens Excel/Sheets at cell reference

2. **Slide Link** - Opens slide preview
   - Console logs: `Navigate to slide:` + `slide_reference`
   - In production: Opens presentation at slide number

### CTA Button
- Executes recommended action
- Console logs: `Execute action:` + `recommended_action`
- In production: Triggers workflow (e.g., auto-update, create task, send notification)

### Hover Tooltip
- Shows on mouse enter/leave
- Displays `hover_summary` in white card above issue
- Positioned centered above the issue card

---

## Backend Integration

**File:** `/supabase/functions/server/index.tsx`

**Response Handler:**
```typescript
if (part.functionCall) {
  const args = part.functionCall.args;
  
  if (functionName === "report_audit_issue") {
    issues.push({
      severity: args.severity,
      title: args.title,
      description: args.details?.difference_reason || '',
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
```

---

## Usage for UI/UX Developers

### To Update the UI:
1. Modify `/components/IssueCard.tsx` for visual changes
2. Update color schemes in the `config` object
3. Customize hover tooltip styling
4. Implement production click handlers for links

### To Add New Fields:
1. Add to function schema in `/supabase/functions/server/index.tsx`
2. Update TypeScript interface in `/components/AuditDetailPage.tsx`
3. Add UI rendering logic in `/components/IssueCard.tsx`

### Testing:
- Use **Structured Data** mode in the UI
- Paste JSON with all fields populated
- Verify each field renders correctly
- Test hover, click interactions
- Validate color coding for each severity level

---

## Notes
- All fields except `severity`, `title`, and `details.difference_reason` are optional
- The system gracefully handles missing optional fields
- Fallback text parsing is available if function calling fails
- Backend console logs all function calls for debugging
