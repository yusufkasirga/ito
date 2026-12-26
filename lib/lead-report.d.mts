export type ReportLead = {
  created_at?: string; page?: string; locale?: string; interest?: string;
  tripNote?: string; name?: string; email?: string;
};
export type ReportCount = { key: string; count: number };
export type ReportWeek = {
  from: string; to: string; complete: boolean; total: number; tests: number;
  pages: ReportCount[]; locales: ReportCount[]; gates: ReportCount[];
};
export const REPORT_GATES: string[];
export function isTestLead(lead: ReportLead): boolean;
export function leadGate(lead: ReportLead): string;
export function weekStart(time: number): number;
export function reportSince(now: number, weeks?: number): number;
export function weeklyReport(leads: ReportLead[], options?: { now?: number; weeks?: number }): {
  generated_at: string; timezone: string; weeks: ReportWeek[];
};
