import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { RecordsTable, RecordsTableSkeleton } from "@/components/records/records-table";
import { getMockRecords } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Records" };

/**
 * Reads the current time, so under Cache Components it must run at request time:
 * `await connection()` first, inside a <Suspense> boundary (see Next docs: caching →
 * "Random values and timestamps").
 *
 * Temporary: `?state=loading|empty|filtered|error` previews the table states.
 */
async function RecordsData({ searchParams }: { searchParams: PageProps<"/records">["searchParams"] }) {
  await connection();
  const { state } = await searchParams;

  if (state === "loading") return <RecordsTableSkeleton />;

  const now = new Date();
  const records = state === "empty" || state === "filtered" ? [] : getMockRecords(now);

  return (
    <RecordsTable
      records={records}
      now={now.toISOString()}
      status={state === "error" ? "error" : "ready"}
      filtered={state === "filtered"}
    />
  );
}

export default function RecordsPage({ searchParams }: PageProps<"/records">) {
  return (
    <main className="mx-auto max-w-360 p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-title">Records</h1>
        <p className="mt-1 text-fg-secondary">Track and manage operational records across your team.</p>
      </header>

      <Suspense fallback={<RecordsTableSkeleton />}>
        <RecordsData searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
