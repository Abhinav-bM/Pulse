"use client";

import { AlertDialog as Primitive } from "radix-ui";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { contentClass, dialogWidths, overlayClass } from "./dialog";

type ConfirmDialogProps = {
  /** Element that opens the dialog. Omit when controlling with `open`. */
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Phrase as a question naming the object: "Delete record PUL-1042?" */
  title: ReactNode;
  /** State the consequence. For destructive actions, say it can't be undone. */
  description: ReactNode;
  /** Name the action: "Delete record", never "OK" or "Yes". */
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  /** E.g. until the user types the workspace name. */
  confirmDisabled?: boolean;
  /**
   * Runs on confirm. While its promise is pending the button shows a spinner
   * and the dialog can't be closed. Throw to keep the dialog open (e.g. on error).
   */
  onConfirm: () => void | Promise<void>;
  /** Optional extra content, e.g. a "type the name to confirm" input. */
  children?: ReactNode;
};

export function ConfirmDialog({
  trigger,
  open: openProp,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive = false,
  confirmDisabled = false,
  onConfirm,
  children,
}: ConfirmDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const open = openProp ?? internalOpen;

  function setOpen(next: boolean) {
    setInternalOpen(next);
    onOpenChange?.(next);
  }

  async function handleConfirm() {
    setPending(true);
    try {
      await onConfirm();
      setOpen(false);
    } catch {
      // Stay open. The caller is responsible for showing the error (e.g. a toast).
    } finally {
      setPending(false);
    }
  }

  return (
    <Primitive.Root
      open={open}
      onOpenChange={(next) => !pending && setOpen(next)}
    >
      {trigger && <Primitive.Trigger asChild>{trigger}</Primitive.Trigger>}
      <Primitive.Portal>
        <Primitive.Overlay className={overlayClass} />
        <Primitive.Content className={cn(contentClass, dialogWidths.sm)}>
          <div className="p-5 pb-4">
            <Primitive.Title className="text-heading text-fg">
              {title}
            </Primitive.Title>
            <Primitive.Description className="mt-1 text-small text-fg-secondary">
              {description}
            </Primitive.Description>
          </div>

          {children && <div className="px-5 pb-4">{children}</div>}

          <div className="flex flex-col-reverse gap-2 px-5 pb-5 max-md:*:w-full md:flex-row md:justify-end">
            <Primitive.Cancel asChild>
              <Button disabled={pending}>{cancelLabel}</Button>
            </Primitive.Cancel>
            <Button
              variant={destructive ? "destructive" : "primary"}
              loading={pending}
              disabled={confirmDisabled}
              onClick={handleConfirm}
            >
              {confirmLabel}
            </Button>
          </div>
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
