export type Severity = "critical" | "warning" | "success" | "resolved";

export interface IssueListItem {
    issue_id: string;
    severity: Severity;
    sheet_name: string;
    cell_ref: string;
    title: string;
    hover_summary: string;
    user_value_preview?: string;
    source_value_preview?: string;
}

export interface IssueDetail {
    issue_id: string;
    severity: Severity;
    title: string;
    sheet_name: string;
    cell_ref: string;
    diff_type: string[];
    user: {
        raw: any;
        display: string;
        type: string;
        formula?: string;
    };
    source: {
        raw: any;
        display: string;
        type: string;
        formula?: string;
    };
    computed: {
        diff_abs: number;
        diff_pct: number;
        threshold_pct: number;
    };
    explanation: {
        short: string;
        reason_code: string;
        fix_suggestion?: string;
    };
    highlight: {
        cells_user: string[];
        cells_source: string[];
    };
    actions: {
        can_resolve: boolean;
        can_ignore: boolean;
    };
    activity_log: Array<{
        ts: string;
        event: string;
    }>;
}

export interface AuditSummary {
    total: number;
    critical: number;
    warning: number;
    success: number;
    resolved: number;
}

export interface SheetStat {
    sheet_name: string;
    issue_count: number;
}

export interface AuditResponse {
    audit_id: string;
    summary: AuditSummary;
    sheets: SheetStat[];
    issues: IssueListItem[];
}

export interface StageStep {
    label: string;
    done: boolean;
}

export interface AuditStatus {
    audit_id: string;
    status: "RUNNING" | "COMPLETED" | "FAILED";
    progress: number;
    stage: string;
    stage_steps: StageStep[];
    logs?: string[];
    error?: string | null;
}
