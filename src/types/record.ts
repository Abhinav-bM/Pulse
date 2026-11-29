export const RECORD_STATUSES = [
  "pending",
  "in_progress",
  "completed",
  "cancelled",
] as const;
export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const STATUS_LABELS: Record<RecordStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const RECORD_PRIORITIES = ["low", "medium", "high", "urgent"] as const;
export type RecordPriority = (typeof RECORD_PRIORITIES)[number];

export const PRIORITY_LABELS: Record<RecordPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  urgent: "Urgent",
};

export type Member = {
  id: string;
  name: string;
  email: string;
};

/** "Record" is a built-in TypeScript type, so the domain type is PulseRecord. */
export type PulseRecord = {
  /** Human-readable ID, e.g. "PUL-1042" */
  id: string;
  title: string;
  status: RecordStatus;
  priority: RecordPriority;
  assignee: Member | null;
  customer: { name: string; email: string };
  /** ISO 8601 strings, so records serialize cleanly from server to client */
  dueAt: string | null;
  createdAt: string;
  updatedAt: string;
};
