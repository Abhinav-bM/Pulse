import {
  CircleCheck,
  CircleDashed,
  CircleDot,
  CircleSlash,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { badgeVariants } from "@/components/ui/badge";
import { STATUS_LABELS, type RecordStatus } from "@/types/record";

const statusStyles: Record<
  RecordStatus,
  { icon: LucideIcon; className: string }
> = {
  pending: {
    icon: CircleDashed,
    className:
      "border-status-pending-border bg-status-pending-bg text-status-pending-text",
  },
  in_progress: {
    icon: CircleDot,
    className:
      "border-status-progress-border bg-status-progress-bg text-status-progress-text",
  },
  completed: {
    icon: CircleCheck,
    className:
      "border-status-completed-border bg-status-completed-bg text-status-completed-text",
  },
  cancelled: {
    icon: CircleSlash,
    className:
      "border-status-cancelled-border bg-status-cancelled-bg text-status-cancelled-text",
  },
};

type StatusBadgeProps = { status: RecordStatus; className?: string };

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { icon: Icon, className: styles } = statusStyles[status];

  return (
    <span className={cn(badgeVariants(), styles, className)}>
      <Icon aria-hidden />
      {STATUS_LABELS[status]}
    </span>
  );
}
