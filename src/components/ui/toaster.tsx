"use client";

import type { CSSProperties } from "react";
import {
  CircleAlert,
  CircleCheck,
  Info,
  LoaderCircle,
  TriangleAlert,
  X,
} from "lucide-react";
import { Toaster as Sonner } from "sonner";

/** Mount once in the root layout. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      visibleToasts={3}
      gap={8}
      offset={16}
      mobileOffset={16}
      closeButton
      style={{ "--width": "360px" } as CSSProperties}
      icons={{
        success: <CircleCheck className="text-success" />,
        error: <CircleAlert className="text-danger" />,
        warning: <TriangleAlert className="text-warning" />,
        info: <Info className="text-info" />,
        loading: <LoaderCircle className="animate-spin text-fg-muted" />,
        close: <X />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-start gap-3 rounded-md border bg-elevated py-3 pr-10 pl-4 shadow-md",
          icon: "mt-0.5 flex size-4 shrink-0 items-center [&>svg]:size-4",
          content: "flex min-w-0 flex-1 flex-col gap-0.5",
          title: "text-body font-medium text-fg",
          description: "text-small text-fg-secondary",
          actionButton:
            "shrink-0 self-center rounded-xs px-1 text-small font-medium text-primary hover:text-primary-hover",
          cancelButton:
            "shrink-0 self-center rounded-xs px-1 text-small font-medium text-fg-secondary hover:text-fg",
          closeButton:
            "absolute top-2.5 right-2.5 flex size-6 items-center justify-center rounded-sm text-fg-muted hover:bg-hover hover:text-fg [&>svg]:size-3.5",
        },
      }}
    />
  );
}
