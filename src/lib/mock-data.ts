import type { Member, PulseRecord, RecordPriority, RecordStatus } from "@/types/record";

/**
 * Temporary mock data until there's a real backend.
 * Deterministic (no Math.random) and relative to `now`, so dates always look current
 * and the server and browser render identical output.
 */

export const MEMBERS: Member[] = [
  { id: "u1", name: "Priya Shah", email: "priya@acme.store" },
  { id: "u2", name: "Marcus Lee", email: "marcus@acme.store" },
  { id: "u3", name: "Aisha Khan", email: "aisha@acme.store" },
  { id: "u4", name: "Tom Becker", email: "tom@acme.store" },
  { id: "u5", name: "Sofia Romero", email: "sofia@acme.store" },
];

export const CURRENT_USER = {...MEMBERS[0], role : "Ops manager" }

type Seed = [
  title: string,
  status: RecordStatus,
  priority: RecordPriority,
  assignee: number | null,
  customer: string,
  dueInDays: number | null,
  updatedHoursAgo: number,
];

const SEEDS: Seed[] = [
  ["Refund for damaged item", "pending", "urgent", 0, "Hannah Wright", -2, 1],
  ["Bulk order from wholesale client", "in_progress", "high", 1, "Northwind Traders", 3, 2],
  ["Update product photos for winter range", "in_progress", "medium", 2, "Internal", 7, 5],
  ["Restock confirmation: ceramic mugs", "completed", "low", 3, "Internal", -1, 20],
  ["Duplicate order #4810", "cancelled", "medium", null, "Leo Martins", null, 30],
  ["Address change before dispatch", "pending", "high", 4, "Grace Okafor", 0, 0.2],
  ["Supplier invoice mismatch", "in_progress", "urgent", 0, "Bluebird Supply Co.", -1, 3],
  ["Customer asking about delivery delay", "pending", "medium", 1, "Daniel Kim", 1, 8],
  ["Missing item in order #4795", "in_progress", "high", 2, "Olivia Brown", 2, 26],
  ["Gift wrapping request", "completed", "low", 4, "Ethan Clarke", -3, 50],
  ["Wrong size delivered", "pending", "high", null, "Mia Fischer", 4, 12],
  ["Set up holiday discount codes", "in_progress", "medium", 3, "Internal", 10, 72],
  ["Chargeback dispute: order #4721", "pending", "urgent", 1, "Noah Patel", -4, 6],
  ["Replace broken lid under warranty", "completed", "medium", 2, "Ava Rossi", -6, 120],
  ["Wholesale price list request", "cancelled", "low", 3, "Harbor & Co.", null, 200],
];

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

export function getMockRecords(now: Date): PulseRecord[] {
  const t = now.getTime();
  return SEEDS.map(([title, status, priority, assignee, customer, dueInDays, updatedHoursAgo], i) => ({
    id: `PUL-${1042 - i}`,
    title,
    status,
    priority,
    assignee: assignee === null ? null : MEMBERS[assignee],
    customer: {
      name: customer,
      email: customer === "Internal" ? "" : `${customer.toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
    },
    dueAt: dueInDays === null ? null : new Date(t + dueInDays * DAY).toISOString(),
    createdAt: new Date(t - (updatedHoursAgo + 48) * HOUR).toISOString(),
    updatedAt: new Date(t - updatedHoursAgo * HOUR).toISOString(),
  }));
}
