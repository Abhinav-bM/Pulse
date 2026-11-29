"use client";

import { X } from "lucide-react";
import { Dialog as Primitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

/* Shared with ConfirmDialog */
export const overlayClass = cn(
  "fixed inset-0 z-50 bg-overlay",
  "data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out",
);

export const contentClass = cn(
  "fixed z-50 flex flex-col border bg-elevated shadow-lg outline-none",
  // Mobile: bottom sheet
  "inset-x-0 bottom-0 max-h-[90vh] rounded-t-lg",
  "data-[state=open]:animate-sheet-in data-[state=closed]:animate-sheet-out",
  // ≥768px: centered dialog
  "md:inset-x-auto md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
  "md:w-[calc(100%-48px)] md:max-h-[calc(100vh-64px)] md:rounded-lg",
  "md:data-[state=open]:animate-dialog-in md:data-[state=closed]:animate-dialog-out",
);

export const dialogWidths = {
  sm: "md:max-w-100", // 400px: confirmations
  md: "md:max-w-140", // 560px: default forms
  lg: "md:max-w-180", // 720px: complex forms
} as const;

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;

type DialogContentProps = ComponentProps<typeof Primitive.Content> & {
  size?: keyof typeof dialogWidths;
  /** Forms: false, so a stray click on the backdrop can't discard typed input. */
  closeOnOutsideClick?: boolean;
};

export function DialogContent({
  size = "md",
  closeOnOutsideClick = true,
  className,
  children,
  onInteractOutside,
  ...props
}: DialogContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className={overlayClass} />
      <Primitive.Content
        className={cn(contentClass, dialogWidths[size], className)}
        onInteractOutside={(e) => {
          if (!closeOnOutsideClick) e.preventDefault();
          onInteractOutside?.(e);
        }}
        {...props}
      >
        {children}
        <Primitive.Close asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            className="absolute top-3 right-3"
          >
            <X />
          </Button>
        </Primitive.Close>
      </Primitive.Content>
    </Primitive.Portal>
  );
}

type DialogHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function DialogHeader({
  title,
  description,
  className,
}: DialogHeaderProps) {
  return (
    <div className={cn("shrink-0 p-5 pr-12", className)}>
      <Primitive.Title className="text-heading text-fg">
        {title}
      </Primitive.Title>
      {description && (
        <Primitive.Description className="mt-1 text-small text-fg-secondary">
          {description}
        </Primitive.Description>
      )}
    </div>
  );
}

export function DialogBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("min-h-0 flex-1 overflow-y-auto px-5 pt-1 pb-5", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex shrink-0 gap-2 border-t border-divider px-5 py-4",
        // Mobile: stacked, full width, primary on top. Desktop: right-aligned row.
        "flex-col-reverse max-md:*:w-full md:flex-row md:justify-end",
        className,
      )}
      {...props}
    />
  );
}
