export enum Severity {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical',
}

export enum ReportStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
}

export interface AIAnalysis {
  severity: Severity;
  category: string;
  technicalSummary: string;
  recommendedAction: string;
}

export interface FaultReport {
  id: string;
  machineId: string;
  description: string;
  timestamp: number;
  status: ReportStatus;
  imageBase64?: string; // Storing base64 for simplicity in this demo
  aiAnalysis?: AIAnalysis;
  reporterName?: string;
}

export type ViewState = 'DASHBOARD' | 'NEW_REPORT' | 'REPORT_DETAIL';
