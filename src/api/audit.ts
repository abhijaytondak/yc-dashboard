import { AuditStatus, AuditResponse, IssueDetail } from '../types/audit';

const API_BASE_URL = 'http://localhost:8000/api/audits/excel';

export const auditApi = {
    create: async (payload: {
        user_file_url?: string;
        source_file_url?: string;
        user_file_content?: string;
        source_file_content?: string;
        instructions?: string;
    }): Promise<{ audit_id: string }> => {
        const res = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Failed to create audit');
        return res.json();
    },

    getStatus: async (auditId: string): Promise<AuditStatus> => {
        const res = await fetch(`${API_BASE_URL}/${auditId}/status`);
        if (!res.ok) throw new Error('Failed to get status');
        return res.json();
    },

    getIssues: async (auditId: string): Promise<AuditResponse> => {
        const res = await fetch(`${API_BASE_URL}/${auditId}/issues`);
        if (!res.ok) throw new Error('Failed to get issues');
        return res.json();
    },

    getIssueDetail: async (auditId: string, issueId: string): Promise<IssueDetail> => {
        const res = await fetch(`${API_BASE_URL}/${auditId}/issues/${issueId}`);
        if (!res.ok) throw new Error('Failed to get issue detail');
        return res.json();
    },

    resolve: async (auditId: string, issueId: string): Promise<{ ok: boolean }> => {
        const res = await fetch(`${API_BASE_URL}/${auditId}/issues/${issueId}/resolve`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to resolve issue');
        return res.json();
    },

    ignore: async (auditId: string, issueId: string): Promise<{ ok: boolean }> => {
        const res = await fetch(`${API_BASE_URL}/${auditId}/issues/${issueId}/ignore`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to ignore issue');
        return res.json();
    },

    rerun: async (auditId: string): Promise<{ audit_id: string }> => {
        const res = await fetch(`${API_BASE_URL}/${auditId}/rerun`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to rerun audit');
        return res.json();
    }
};
