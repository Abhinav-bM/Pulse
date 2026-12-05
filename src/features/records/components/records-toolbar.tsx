"use client";

import { useEffect, useState } from "react";
import { SearchInput } from "@/components/ui/input";
import {
  PRIORITY_LABELS,
  RECORD_PRIORITIES,
  RECORD_STATUSES,
  type RecordPriority,
  type RecordStatus,
  STATUS_LABELS,
} from "@/types/record";
import {
  DropdownMenuTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, XIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function RecordsToolbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentParams = searchParams.toString();
  const currentQuery = searchParams.get("q") ?? "";

  const statusValues = new Set(searchParams.get("status")?.split(",") ?? []);
  const selectedStatuses = RECORD_STATUSES.filter((status) =>
    statusValues.has(status),
  );

  const priorityValues = new Set(
    searchParams.get("priority")?.split(",") ?? [],
  );
  const selectedPriorities = RECORD_PRIORITIES.filter((priority) =>
    priorityValues.has(priority),
  );

  const handleStatusChange = (status: RecordStatus, checked: boolean) => {
    const params = new URLSearchParams(currentParams);
    const nextStatuses = new Set(selectedStatuses);

    if (checked) {
      nextStatuses.add(status);
    } else {
      nextStatuses.delete(status);
    }

    const statusValue = RECORD_STATUSES.filter((s) => nextStatuses.has(s)).join(
      ",",
    );

    if (statusValue) {
      params.set("status", statusValue);
    } else {
      params.delete("status");
    }

    params.delete("page");

    const nextParams = params.toString();
    router.replace(nextParams ? `${pathname}?${nextParams}` : pathname, {
      scroll: false,
    });
  };

  const handlePriorityChange = (priority: RecordPriority, checked: boolean) => {
    const params = new URLSearchParams(currentParams);
    const nextPriorities = new Set(selectedPriorities);

    if (checked) {
      nextPriorities.add(priority);
    } else {
      nextPriorities.delete(priority);
    }

    const priorityValue = RECORD_PRIORITIES.filter((p) =>
      nextPriorities.has(p),
    ).join(",");

    if (priorityValue) {
      params.set("priority", priorityValue);
    } else {
      params.delete("priority");
    }

    params.delete("page");

    const nextParams = params.toString();
    router.replace(nextParams ? `${pathname}?${nextParams}` : pathname, {
      scroll: false,
    });
  };

  const handleClearFilters = () => {
    const params = new URLSearchParams(currentParams);
    params.delete("q");
    params.delete("status");
    params.delete("priority");
    params.delete("page");
    const nextParams = params.toString();
    router.replace(nextParams ? `${pathname}?${nextParams}` : pathname, {
      scroll: false,
    });
  };

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <RecordsSearchInput
        key={currentQuery}
        currentParams={currentParams}
        initialQuery={currentQuery}
      />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="sm">
            {selectedStatuses.length === 0
              ? "Status"
              : `Status · ${selectedStatuses.length}`}
            <ChevronDown aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
          {RECORD_STATUSES.map((status) => (
            <DropdownMenuCheckboxItem
              key={status}
              checked={selectedStatuses.includes(status)}
              onSelect={(e) => e.preventDefault()}
              onCheckedChange={(checked) => handleStatusChange(status, checked)}
            >
              {STATUS_LABELS[status]}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="sm">
            {selectedPriorities.length === 0
              ? "Priority"
              : `Priority · ${selectedPriorities.length}`}
            <ChevronDown aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Filter by priority</DropdownMenuLabel>
          {RECORD_PRIORITIES.map((priority) => (
            <DropdownMenuCheckboxItem
              key={priority}
              checked={selectedPriorities.includes(priority)}
              onSelect={(e) => e.preventDefault()}
              onCheckedChange={(checked) =>
                handlePriorityChange(priority, checked)
              }
            >
              {PRIORITY_LABELS[priority]}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      {selectedStatuses.length > 0 ||
      selectedPriorities.length > 0 ||
      currentQuery.length > 0 ? (
        <Button variant="secondary" size="sm" onClick={handleClearFilters}>
          Clear filters
          <XIcon aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}

function RecordsSearchInput({
  currentParams,
  initialQuery,
}: {
  currentParams: string;
  initialQuery: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const params = new URLSearchParams(currentParams);
      const trimmedQuery = query.trim();

      if (trimmedQuery) {
        params.set("q", trimmedQuery);
      } else {
        params.delete("q");
      }

      if (trimmedQuery !== initialQuery) {
        params.delete("page");
      }

      const nextParams = params.toString();
      const nextUrl = nextParams ? `${pathname}?${nextParams}` : pathname;
      const currentUrl = currentParams
        ? `${pathname}?${currentParams}`
        : pathname;

      if (nextUrl !== currentUrl) {
        router.replace(nextUrl, { scroll: false });
      }
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [currentParams, pathname, query, router, initialQuery]);

  return (
    <SearchInput
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      aria-label="Search records"
      placeholder="Search by ID, title or customer…"
      size="sm"
      className="w-full sm:w-80"
    />
  );
}
