import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import {
  RecordsTable,
  RecordsTableSkeleton,
} from "@/components/records/records-table";
import { getMockRecords } from "@/lib/mock-data";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  RECORD_PRIORITIES,
  RECORD_STATUSES,
  type RecordStatus,
} from "@/types/record";
import { RecordsToolbar } from "@/components/records/records-toolbar";

export const metadata: Metadata = { title: "Records" };

/**
 * Reads the current time, so under Cache Components it must run at request time:
 * `await connection()` first, inside a <Suspense> boundary (see Next docs: caching →
 * "Random values and timestamps").
 */
async function RecordsData({
  searchParams,
}: {
  searchParams: PageProps<"/records">["searchParams"];
}) {
  await connection();
  const { q, status, priority } = await searchParams;

  const now = new Date();

  const query = typeof q === "string" ? q.trim().toLowerCase() : "";

  const statusValues =
    typeof status === "string"
      ? status
          .split(",")
          .filter((value): value is RecordStatus =>
            RECORD_STATUSES.some((allowed) => allowed === value),
          )
      : [];
  const selectedStatuses = new Set(statusValues);

  const priorityValues =
    typeof priority === "string"
      ? priority
          .split(",")
          .filter((value) =>
            RECORD_PRIORITIES.some((allowed) => allowed === value),
          )
      : [];
  const selectedPriorities = new Set(priorityValues);

  const allRecords = getMockRecords(now);

  const records =
    query || selectedStatuses.size > 0 || selectedPriorities.size > 0
      ? allRecords.filter((record) => {
          const searchableText = [
            record.id,
            record.title,
            record.customer.name,
            record.customer.email,
          ]
            .join(" ")
            .toLowerCase();

          const matchesQuery = !query || searchableText.includes(query);
          const matchesStatus =
            selectedStatuses.size === 0 || selectedStatuses.has(record.status);
          const matchesPriority =
            selectedPriorities.size === 0 ||
            selectedPriorities.has(record.priority);
          return matchesQuery && matchesStatus && matchesPriority;
        })
      : allRecords;

  const hasActiveFilters =
    Boolean(query) || selectedStatuses.size > 0 || selectedPriorities.size > 0;

  return (
    <>
      {hasActiveFilters && (
        <p className="mb-3 text-small text-fg-muted" aria-live="polite">
          {records.length} {records.length === 1 ? "record" : "records"}
        </p>
      )}
      <RecordsTable
        key={`${query}|${statusValues.join(",")}|${priorityValues.join(",")}`}
        records={records}
        now={now.toISOString()}
        filtered={hasActiveFilters}
      />
    </>
  );
}

export default function RecordsPage({ searchParams }: PageProps<"/records">) {
  return (
    <div className="">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-title">Records</h1>
          <p className="mt-1 text-fg-secondary">
            Track and manage operational records across your team.
          </p>
        </div>

        <Button variant="primary" className="shrink-0">
          <PlusIcon aria-hidden="true" />
          New record
        </Button>
      </header>
      <Suspense fallback={null}>
        <RecordsToolbar />
      </Suspense>
      <Suspense fallback={<RecordsTableSkeleton />}>
        <RecordsData searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
