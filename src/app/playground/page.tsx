import { Copy, MoreHorizontal, Pencil, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd, Tooltip } from "@/components/ui/tooltip";
import { PriorityIndicator } from "@/features/records/components/priority-indicator";
import { RECORD_PRIORITIES } from "@/types/record";

export default function Home() {
  return (
    <main className="min-h-screen space-y-8 p-16">
      {/* 1. Icon toolbar */}
      <div className="flex items-center gap-1">
        <Tooltip content="Edit">
          <Button variant="ghost" size="icon-md" aria-label="Edit">
            <Pencil />
          </Button>
        </Tooltip>
        <Tooltip content="Copy ID">
          <Button variant="ghost" size="icon-md" aria-label="Copy ID">
            <Copy />
          </Button>
        </Tooltip>
        <Tooltip content="More actions">
          <Button variant="ghost" size="icon-md" aria-label="More actions">
            <MoreHorizontal />
          </Button>
        </Tooltip>
        <Tooltip content="Close" side="right">
          <Button variant="ghost" size="icon-md" aria-label="Close">
            <X />
          </Button>
        </Tooltip>
      </div>

      {/* 2. Shortcut hint */}
      <Tooltip
        content={
          <>
            Search records <Kbd>/</Kbd>
          </>
        }
        side="bottom"
      >
        <Button>
          <Search /> Search
        </Button>
      </Tooltip>

      {/* 3. Icon-only priorities */}
      <div className="flex items-center gap-4">
        {RECORD_PRIORITIES.map((p) => (
          <PriorityIndicator key={p} priority={p} iconOnly />
        ))}
      </div>

      {/* 4. Full timestamp on a relative date */}
      <p className="text-small text-fg-secondary">
        Updated{" "}
        <Tooltip content="Sun, Nov 29, 2026 at 3:42 PM">
          <time
            dateTime="2026-11-29T15:42"
            tabIndex={0}
            className="underline decoration-dotted underline-offset-2"
          >
            2h ago
          </time>
        </Tooltip>
      </p>

      {/* 5. Disabled button pattern */}
      <Tooltip content="Only admins can delete records">
        <span tabIndex={0} className="inline-block">
          <Button variant="destructive" disabled>
            Delete
          </Button>
        </span>
      </Tooltip>
    </main>
  );
}
