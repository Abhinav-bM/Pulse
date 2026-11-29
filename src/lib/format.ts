/**
 * Date formatting for Pulse (design doc §7.5).
 * Every function takes `now` explicitly so the server render and the browser
 * hydration produce identical text (no hydration mismatch).
 */

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * Every date is shown in ONE explicit time zone. Without it, a server running in
 * UTC and a browser in IST would format the same instant differently → hydration
 * errors. TODO: make this a workspace setting (Settings → General).
 */
export const TIME_ZONE = "UTC";

const shortDate = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, month: "short", day: "numeric" });
const shortDateYear = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  month: "short",
  day: "numeric",
  year: "numeric",
});
const fullDate = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});
/** "2026-11-29" in TIME_ZONE: used for calendar-day math. */
const isoDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const toDate = (d: string | Date) => (typeof d === "string" ? new Date(d) : d);
const dayNumber = (d: Date) => Date.parse(isoDay.format(d)) / DAY;
const yearOf = (d: Date) => isoDay.format(d).slice(0, 4);

/** "Nov 29" (adds the year when it isn't the current year). */
export function formatShortDate(value: string | Date, now: Date): string {
  const d = toDate(value);
  return yearOf(d) === yearOf(now) ? shortDate.format(d) : shortDateYear.format(d);
}

/** "Sun, Nov 29, 2026, 3:42 PM UTC", used in tooltips. */
export function formatFullDate(value: string | Date): string {
  return fullDate.format(toDate(value));
}

/** Past timestamps: "Just now", "5m ago", "2h ago", "Yesterday", "3d ago", then "Nov 22". */
export function formatRelativePast(value: string | Date, now: Date): string {
  const diff = now.getTime() - toDate(value).getTime();
  if (diff < MINUTE) return "Just now";
  if (diff < HOUR) return `${Math.floor(diff / MINUTE)}m ago`;
  if (diff < DAY) return `${Math.floor(diff / HOUR)}h ago`;
  if (diff < 2 * DAY) return "Yesterday";
  if (diff < 7 * DAY) return `${Math.floor(diff / DAY)}d ago`;
  return formatShortDate(value, now);
}

/** Calendar-day difference (due date minus today), ignoring time of day. */
export function daysUntil(value: string | Date, now: Date): number {
  return Math.round(dayNumber(toDate(value)) - dayNumber(now));
}

/** Due dates: "Today", "Tomorrow", "Dec 4", or "3d overdue" (past dates always say "overdue"). */
export function formatDueDate(value: string | Date, now: Date): { label: string; overdue: boolean } {
  const days = daysUntil(value, now);
  if (days < 0) return { label: `${-days}d overdue`, overdue: true };
  if (days === 0) return { label: "Today", overdue: false };
  if (days === 1) return { label: "Tomorrow", overdue: false };
  return { label: formatShortDate(value, now), overdue: false };
}
