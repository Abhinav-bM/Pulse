import Link from "next/link";

/** Placeholder until Step 8 (Record details page). */
export default function RecordDetailsPage() {
  return (
    <main className="p-8">
      <Link href="/records" className="text-small text-primary hover:text-primary-hover">
        ← Records
      </Link>
      <h1 className="mt-2 text-title">Record details</h1>
      <p className="mt-1 text-fg-muted">Coming in Step 8.</p>
    </main>
  );
}
