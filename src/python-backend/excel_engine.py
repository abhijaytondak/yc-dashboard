import io
import openpyxl
from typing import Dict, List, Any, Optional

def normalize_value(value: Any):
    """
    Normalize Excel values for comparison.
    - Handles None/NoneType -> None
    - Numbers: standardizes formatting (optional, but raw comparison is strictly type-based usually)
    - Strings: Strip whitespace
    """
    if value is None:
        return None
    if isinstance(value, str):
        return value.strip()
    return value

def get_cell_type(value: Any) -> str:
    if value is None:
        return "blank"
    if isinstance(value, (int, float)):
        return "number"
    if isinstance(value, str):
        # detection of error strings like #N/A could be here
        if value.startswith("#"):
            return "error"
        return "string"
    return str(type(value))

def compare_excel_streams(user_file_bytes: bytes, source_file_bytes: bytes) -> Dict[str, Any]:
    """
    Compares two excel files and returns the PRD-compliant issue list.
    """
    
    # Load Workbooks (data_only=True to read values, not formulas for primary comparison)
    # We might need a second pass or load with data_only=False if we want to check formulas.
    # For V1 optimization, let's load ONCE. If we need formulas, openpyxl allows accessing properies but values are cached.
    # Actually, comparing evaluating values is usually what's desired for 'Output' audits.
    try:
        wb_user = openpyxl.load_workbook(io.BytesIO(user_file_bytes), data_only=True)
        wb_source = openpyxl.load_workbook(io.BytesIO(source_file_bytes), data_only=True)
    except Exception as e:
        return {"error": f"Failed to load Excel files: {str(e)}"}

    # Also load formula versions if we want formula mismatch detection (PRD mentions it)
    # Minimizing compute: Let's assume for v1 we focus on VALUES first as primary "Source of Truth" check
    # But PRD Step 7.3 mentions Formula mismatch. 
    # Let's sticking to Value comparison for this specific simplified implementation first, or 
    # we can check formulas if we load without data_only=True. 
    # Openpyxl is weird: you usually need two workbook instances to get both formula string AND evaluated value safely.
    # For now, let's stick to VALUES as the primary "Audit" goal.
    
    issues = []
    summary = {"total": 0, "critical": 0, "warning": 0, "success": 0, "resolved": 0}
    sheet_stats = []

    user_sheet_names = wb_user.sheetnames
    source_sheet_names = wb_source.sheetnames
    
    # 1. Sheet Presence Check
    for s_name in source_sheet_names:
        if s_name not in user_sheet_names:
            # Critical Structure Issue
            issue = {
                "issue_id": f"MISSING_SHEET_{s_name}",
                "severity": "critical",
                "title": "Missing Sheet",
                "sheet_name": s_name,
                "cell_ref": "N/A",
                "hover_summary": f"Sheet '{s_name}' is missing in user file.",
                "user_value_preview": "Missing",
                "source_value_preview": "Exists",
                "diff_type": "STRUCTURAL"
            }
            issues.append(issue)
            summary["critical"] += 1
            summary["total"] += 1
            continue
            
        # Compare Sheets
        ws_user = wb_user[s_name]
        ws_source = wb_source[s_name]
        
        sheet_issues_count = 0
        
        # Iterate source cells (Source is Truth)
        # Using iter_rows is efficient
        # We need to handle bounds. If User sheet is smaller, that's a range issue.
        # Simplification: Iterate the used range of Source.
        
        for row in ws_source.iter_rows():
            for s_cell in row:
                coord = s_cell.coordinate # e.g. A1
                
                # Try to get corresponding user cell
                try:
                    u_cell = ws_user[coord]
                    u_val = normalize_value(u_cell.value)
                except:
                    u_val = None # Cell might not exist if user sheet is smaller
                
                s_val = normalize_value(s_cell.value)
                
                # 7.2 Comparison Logic
                is_issue = False
                severity = "success"
                diff_type = None
                hover = ""
                
                # Check 1: Errors
                if get_cell_type(u_val) == "error" or get_cell_type(s_val) == "error":
                     # Always flag errors? PRD says Critical if important. Let's say Warning for default.
                     if u_val != s_val:
                         is_issue = True
                         severity = "critical"
                         diff_type = "ERROR_VALUE"
                         hover = "Error value detected"

                # Check 2: Values
                elif u_val != s_val:
                    is_issue = True
                    diff_type = "VALUE_MISMATCH"
                    
                    # Numeric Compare
                    if isinstance(u_val, (int, float)) and isinstance(s_val, (int, float)):
                        diff = abs(u_val - s_val)
                        if s_val != 0:
                            pct_diff = diff / abs(s_val)
                            if pct_diff > 0.05: # > 5% Critical
                                severity = "critical"
                                hover = f"Value differs by {pct_diff:.1%}"
                            else:
                                severity = "warning" # < 5% Warning
                                hover = f"Value differs by {pct_diff:.1%} (within tolerance)"
                        else:
                            # Source is 0, User is not
                            severity = "critical"
                            hover = "User value is non-zero (Source is 0)"
                    else:
                        # Type mismatch or String mismatch
                        severity = "warning"
                        # Highlighting stringent differences
                        if str(u_val).lower() != str(s_val).lower():
                             hover = "Text mismatch"
                        else:
                             hover = "Case/Format mismatch"
                             
                
                if is_issue:
                    issue = {
                        "issue_id": f"DIFF_{s_name}_{coord}",
                        "severity": severity.upper(), # Uppercase for consistency
                        "title": "Value Mismatch" if diff_type == "VALUE_MISMATCH" else "Error",
                        "sheet_name": s_name,
                        "cell_ref": coord,
                        "hover_summary": hover,
                        "user_value_preview": str(u_val),
                        "source_value_preview": str(s_val),
                        "diff_type": diff_type
                    }
                    issues.append(issue)
                    sheet_issues_count += 1
                    summary["total"] += 1
                    if severity == "critical":
                        summary["critical"] += 1
                    else:
                        summary["warning"] += 1
                else:
                    # Success tracking (optional, maybe don't store every success cell to save JSON size)
                    pass
        
        sheet_stats.append({
            "sheet_name": s_name,
            "issue_count": sheet_issues_count
        })

    # Final Output Construction
    return {
        "summary": summary,
        "sheets": sheet_stats,
        "issues": issues,
        "status": "COMPLETED"
    }
