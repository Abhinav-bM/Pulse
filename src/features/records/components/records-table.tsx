"use client";

import { useMemo, useState, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type RowData,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import {
  ChevronDown,
  Clock,
  Copy,
  Delete,
  Inbox,
  MoreHorizontal,
  Pencil,
  Plus,
  SearchX,
  Trash2,
  UserPlus,
  XIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatDueDate,
  formatFullDate,
  formatRelativePast,
  formatShortDate,
} from "@/lib/format";
import { toast } from "@/lib/toast";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  RowPerPageSelector,
  SortableHeader,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableError,
  TableHead,
  TableHeader,
  TableMessage,
  TablePagination,
  TableRow,
  TableSkeletonRows,
} from "@/components/ui/table";
import { Tooltip } from "@/components/ui/tooltip";
import { PriorityIndicator } from "./priority-indicator";
import { StatusBadge } from "./status-badge";
import {
  RECORD_PRIORITIES,
  RECORD_STATUSES,
  STATUS_LABELS,
  type PulseRecord,
} from "@/types/record";

/* Let each column carry classes for its <th> and <td> (width, alignment, responsive hiding). */
declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    className?: string;
  }
}

const statusRank = (s: PulseRecord["status"]) => RECORD_STATUSES.indexOf(s);
const priorityRank = (p: PulseRecord["priority"]) =>
  RECORD_PRIORITIES.indexOf(p);
const isClosed = (r: PulseRecord) =>
  r.status === "completed" || r.status === "cancelled";

/** Closed records never read as "overdue": they just show the date. */
function dueInfo(r: PulseRecord, now: Date) {
  if (!r.dueAt) return null;
  if (isClosed(r))
    return { label: formatShortDate(r.dueAt, now), overdue: false };
  return formatDueDate(r.dueAt, now);
}

function buildColumns(
  now: Date,
  onDelete: (r: PulseRecord) => void,
): ColumnDef<PulseRecord>[] {
  return [
    {
      id: "select",
      enableSorting: false,
      meta: { className: "w-10 pr-0" },
      header: ({ table }) => (
        <Checkbox
          aria-label="Select all records on this page"
          checked={
            table.getIsAllRowsSelected()
              ? true
              : table.getIsSomeRowsSelected()
                ? "indeterminate"
                : false
          }
          onCheckedChange={(v) => table.toggleAllRowsSelected(v === true)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          aria-label={`Select ${row.original.id}`}
          checked={row.getIsSelected()}
          onCheckedChange={(v) => row.toggleSelected(v === true)}
        />
      ),
    },
    {
      accessorKey: "id",
      header: "ID",
      meta: { className: "hidden w-24 lg:table-cell" },
      cell: ({ getValue }) => (
        <span className="font-mono text-caption font-normal text-fg-secondary">
          {getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "title",
      header: "Title",
      meta: { className: "min-w-56" },
      cell: ({ row }) => (
        <Link
          href={`/records/${row.original.id}`}
          className={cn(
            "block max-w-80 truncate rounded-xs hover:underline xl:max-w-md",
            row.original.status === "cancelled"
              ? "text-fg-muted"
              : "font-medium text-fg",
          )}
        >
          {row.original.title}
        </Link>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      sortingFn: (a, b) =>
        statusRank(a.original.status) - statusRank(b.original.status),
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      accessorKey: "priority",
      header: "Priority",
      sortDescFirst: true,
      sortingFn: (a, b) =>
        priorityRank(a.original.priority) - priorityRank(b.original.priority),
      cell: ({ row }) => <PriorityIndicator priority={row.original.priority} />,
    },
    {
      id: "assignee",
      header: "Assignee",
      accessorFn: (r) => r.assignee?.name,
      sortUndefined: "last",
      cell: ({ row }) => {
        const a = row.original.assignee;
        if (!a) return <span className="text-fg-muted">Unassigned</span>;
        return (
          <span className="inline-flex items-center gap-2">
            <Avatar name={a.name} />
            {a.name}
          </span>
        );
      },
    },
    {
      id: "customer",
      header: "Customer",
      accessorFn: (r) => r.customer.name,
      meta: { className: "hidden xl:table-cell" },
      cell: ({ getValue }) => (
        <span className="block max-w-48 truncate text-fg-secondary">
          {getValue<string>()}
        </span>
      ),
    },
    {
      id: "dueAt",
      header: "Due",
      accessorFn: (r) => (r.dueAt ? Date.parse(r.dueAt) : undefined),
      // Numbers sort descending first by default; due dates should show soonest/overdue first.
      sortDescFirst: false,
      sortUndefined: "last",
      cell: ({ row }) => {
        const { dueAt } = row.original;
        const due = dueInfo(row.original, now);
        if (!dueAt || !due) return <span className="text-fg-muted">—</span>;
        const { label, overdue: showOverdue } = due;
        return (
          <Tooltip content={formatFullDate(dueAt)}>
            <time
              dateTime={dueAt}
              tabIndex={-1}
              className={cn(
                "inline-flex items-center gap-1",
                showOverdue
                  ? "font-medium text-warning-text"
                  : isClosed(row.original) && "text-fg-muted",
              )}
            >
              {showOverdue && <Clock className="size-3 stroke-2" aria-hidden />}
              {label}
            </time>
          </Tooltip>
        );
      },
    },
    {
      id: "updatedAt",
      header: "Updated",
      accessorFn: (r) => Date.parse(r.updatedAt),
      sortDescFirst: true,
      meta: { className: "hidden lg:table-cell" },
      cell: ({ row }) => (
        <Tooltip content={formatFullDate(row.original.updatedAt)}>
          <time
            dateTime={row.original.updatedAt}
            tabIndex={-1}
            className="text-fg-muted"
          >
            {formatRelativePast(row.original.updatedAt, now)}
          </time>
        </Tooltip>
      ),
    },
    {
      id: "actions",
      enableSorting: false,
      meta: { className: "w-12 text-right" },
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Actions for ${row.original.id}`}
              className={cn(
                // Hidden until row hover/focus on desktop; always visible on touch screens
                "opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100",
                "pointer-coarse:opacity-100",
              )}
            >
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/records/${row.original.id}`}>
                <Pencil /> Open
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => toast.info("Assign coming in Step 9")}
            >
              <UserPlus /> Assign
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                void navigator.clipboard?.writeText(row.original.id);
                toast.success(`Copied ${row.original.id}`);
              }}
            >
              <Copy /> Copy ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              destructive
              onSelect={() => onDelete(row.original)}
            >
              <Trash2 /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];
}

type RecordsTableProps = {
  records: PulseRecord[];
  /** ISO timestamp from the server, so relative dates match between server and browser. */
  now: string;
  status?: "ready" | "error";
  /** True when filters/search are active: changes the empty-state message. */
  filtered?: boolean;
  density?: "default" | "compact";
  currentPage?: number;
  hasNextPage?: boolean;
  hasPrevious?: boolean;
  totalRecords: number;
  pageSize: number;
};

export function RecordsTable({
  records,
  now: nowIso,
  status = "ready",
  filtered = false,
  density = "default",
  currentPage = 1,
  hasNextPage = false,
  hasPrevious = false,
  totalRecords,
  pageSize,
}: RecordsTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const now = useMemo(() => new Date(nowIso), [nowIso]);
  // Local copy so the demo delete works without a backend.
  const [data, setData] = useState(records);
  const [sorting, setSorting] = useState<SortingState>([
    { id: "updatedAt", desc: true },
  ]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [toDelete, setToDelete] = useState<PulseRecord | null>(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState<boolean>(false);

  const columns = useMemo(() => buildColumns(now, setToDelete), [now]);

  // TanStack Table returns new functions each render; the React Compiler lint flags this, but it's expected.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, rowSelection },
    getRowId: (r) => r.id,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const rows = table.getRowModel().rows;

  const selectedCount = table.getSelectedRowModel().rows.length;

  function updateRecordStatus(status: PulseRecord["status"]) {
    const selectedIds = new Set(
      table.getSelectedRowModel().rows.map((row) => row.original.id),
    );
    setData((prev) =>
      prev.map((r) => (selectedIds.has(r?.id) ? { ...r, status } : r)),
    );
    table.resetRowSelection();
  }

  const handleBulkDelete = () => {
    const selectedIds = new Set(
      table.getSelectedRowModel().rows.map((row) => row.original.id),
    );
    setData((pre) => pre.filter((r) => !selectedIds.has(r.id)));
    table.resetRowSelection();
    toast.success(`Deleted ${selectedIds.size} records`);
  };

  function handleRowClick(e: MouseEvent<HTMLTableRowElement>, id: string) {
    const target = e.target as HTMLElement;
    if (
      target.closest("a, button, [role=checkbox], [role=menuitem], [role=menu]")
    )
      return;
    if (window.getSelection()?.toString()) return;
    router.push(`/records/${id}`);
  }

  const handlePaginationNext = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (hasNextPage) {
      params.set("page", String(currentPage + 1));
      router.replace(`${pathname}?${params.toString()}`);
    }
  };

  const handlePaginationPrevious = () => {
    if (currentPage > 1) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(currentPage - 1));
      router.replace(`${pathname}?${params.toString()}`);
    }
  };

  const handlePageSizeClick = (size: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("pageSize", String(size));
    params.delete("page");
    router.replace(`${pathname}?${params.toString()}`);
  };

  function Pagination() {
    return (
      <div className="flex justify-end">
        <TablePagination
          className="mt-2 md:mt-3"
          onNext={handlePaginationNext}
          onPrevious={handlePaginationPrevious}
          currentPage={currentPage}
          hasNextPage={hasNextPage}
          hasPrevious={hasPrevious}
          totalRecords={totalRecords}
          pageSize={pageSize}
        />
      </div>
    );
  }

  function PageSizePicker() {
    return (
      <div className="flex justify-end">
        <RowPerPageSelector
          sizes={[10, 25, 50]}
          onPageSizeClick={handlePageSizeClick}
          currentSize={pageSize}
          className="mt-2"
        />
      </div>
    );
  }

  if (status === "error") {
    return (
      <TableContainer>
        <TableError
          title="Couldn't load records"
          onRetry={() => router.refresh()}
        />
      </TableContainer>
    );
  }

  if (data.length === 0) {
    return (
      <TableContainer>
        {filtered ? (
          <TableMessage
            icon={SearchX}
            title="No records match these filters"
            description="Try a different search term or remove some filters."
          />
        ) : (
          <TableMessage
            icon={Inbox}
            title="No records yet"
            description="Records you create or import will show up here."
            action={
              <Button variant="primary">
                <Plus /> New record
              </Button>
            }
          />
        )}
      </TableContainer>
    );
  }

  return (
    <>
      {selectedCount > 0 && (
        <div className="mb-3 flex items-center gap-3 rounded-md border bg-surface px-3 py-2">
          <span className="text-small text-fg">{selectedCount} selected</span>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="sm">
                Status
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent>
              <DropdownMenuLabel>Change status to</DropdownMenuLabel>
              {RECORD_STATUSES.map((status) => (
                <DropdownMenuItem
                  key={status}
                  onSelect={() => updateRecordStatus(status)}
                >
                  {STATUS_LABELS[status]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setIsBulkDeleteOpen(true)}
          >
            Delete <Delete />
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => table.resetRowSelection()}
          >
            Clear
            <XIcon aria-hidden="true" />
          </Button>
        </div>
      )}
      {/* ≥768px: table */}
      <TableContainer className="hidden md:block">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  return (
                    <TableHead
                      key={header.id}
                      className={header.column.columnDef.meta?.className}
                      aria-sort={
                        sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {header.column.getCanSort() ? (
                        <SortableHeader
                          direction={sorted}
                          onToggle={header.column.getToggleSortingHandler()!}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                        </SortableHeader>
                      ) : (
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )
                      )}
                    </TableHead>
                  );
                })}
              </tr>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                selected={row.getIsSelected()}
                density={density}
                className="cursor-pointer"
                onClick={(e) => handleRowClick(e, row.original.id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cell.column.columnDef.meta?.className}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <PageSizePicker />
      <div className="hidden md:block">
        <Pagination />
      </div>

      {/* <768px: stacked list */}
      <ul className="divide-y divide-divider rounded-md border bg-surface md:hidden">
        {rows.map(({ original: r }) => {
          const due = dueInfo(r, now);
          const showOverdue = due?.overdue;
          return (
            <li key={r.id}>
              <Link
                href={`/records/${r.id}`}
                className="flex flex-col gap-2 px-4 py-3 active:bg-hover"
              >
                <span className="flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "line-clamp-2 text-small",
                      r.status === "cancelled"
                        ? "text-fg-muted"
                        : "font-medium text-fg",
                    )}
                  >
                    {r.title}
                  </span>
                  <StatusBadge status={r.status} />
                </span>
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-caption font-normal text-fg-muted">
                  <span className="font-mono">{r.id}</span>
                  <PriorityIndicator
                    priority={r.priority}
                    className="text-caption"
                  />
                  {r.assignee && (
                    <span className="inline-flex items-center gap-1.5">
                      <Avatar name={r.assignee.name} />
                      {r.assignee.name}
                    </span>
                  )}
                  {due && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1",
                        showOverdue && "font-medium text-warning-text",
                      )}
                    >
                      {showOverdue && (
                        <Clock className="size-3 stroke-2" aria-hidden />
                      )}
                      {showOverdue ? due.label : `Due ${due.label}`}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="md:hidden">
        <Pagination />
      </div>

      <ConfirmDialog
        open={toDelete !== null}
        onOpenChange={(open) => !open && setToDelete(null)}
        destructive
        title={`Delete record ${toDelete?.id}?`}
        description="This record and its activity history will be permanently deleted. This can't be undone."
        confirmLabel="Delete record"
        onConfirm={async () => {
          await new Promise((r) => setTimeout(r, 600));
          const id = toDelete!.id;
          setData((d) => d.filter((r) => r.id !== id));
          setRowSelection((s) => {
            const next = { ...s };
            delete next[id];
            return next;
          });
          toast.success(`Deleted ${id}`);
        }}
      />

      <ConfirmDialog
        open={isBulkDeleteOpen}
        destructive
        onOpenChange={setIsBulkDeleteOpen}
        title={`Delete ${selectedCount} ${
          selectedCount === 1 ? "record" : "records"
        }?`}
        description="The selected records and their activity history will be permanently deleted. This can't be undone."
        confirmLabel={`Delete ${selectedCount} ${
          selectedCount === 1 ? "record" : "records"
        }`}
        onConfirm={handleBulkDelete}
      />
    </>
  );
}

/** Loading state with the real column layout. Usable as a Suspense fallback from a Server Component. */
export function RecordsTableSkeleton() {
  const columns = [
    { className: "w-10 pr-0" },
    { className: "hidden w-24 lg:table-cell" },
    { className: "min-w-56" },
    {},
    {},
    {},
    { className: "hidden xl:table-cell" },
    {},
    { className: "hidden lg:table-cell" },
    { className: "w-12" },
  ];
  const headers = [
    "",
    "ID",
    "Title",
    "Status",
    "Priority",
    "Assignee",
    "Customer",
    "Due",
    "Updated",
    "",
  ];
  return (
    <TableContainer aria-busy="true" aria-label="Loading records">
      <Table>
        <TableHeader>
          <tr>
            {headers.map((h, i) => (
              <TableHead key={i} className={columns[i].className}>
                {h}
              </TableHead>
            ))}
          </tr>
        </TableHeader>
        <TableBody>
          <TableSkeletonRows columns={columns} />
        </TableBody>
      </Table>
    </TableContainer>
  );
}
