export const APP_NAME = "ReportForge";

export const REPORT_STATUS = {
  PENDING: "pending",
  RUNNING: "running",
  COMPLETED: "completed",
  FAILED: "failed",
  CANCELLED: "cancelled",
} as const;

export const FILE_TYPES = {
  PDF: "pdf",
  EXCEL: "excel",
  SLIDES: "slides",
} as const;

export const ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  MANAGER: "manager",
  USER: "user",
} as const;

export type ReportStatus =
  (typeof REPORT_STATUS)[keyof typeof REPORT_STATUS];
export type FileType = (typeof FILE_TYPES)[keyof typeof FILE_TYPES];
export type Role = (typeof ROLES)[keyof typeof ROLES];
