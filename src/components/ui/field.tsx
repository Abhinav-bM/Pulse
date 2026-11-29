import { CircleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      className={cn("text-small font-medium text-fg", className)}
      {...props}
    />
  );
}

/** Props that Field hands to its control so label, hint and error are linked. */
export type FieldControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  required?: boolean;
};

type FieldProps = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  optional?: boolean;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
};

export function Field({
  id,
  label,
  hint,
  error,
  required,
  optional,
  className,
  children,
}: FieldProps) {
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id}>
        {label}
        {required && (
          <span className="text-fg-muted" aria-hidden>
            {" "}
            *
          </span>
        )}
        {optional && (
          <span className="font-normal text-fg-muted"> (optional)</span>
        )}
      </Label>

      {children({
        id,
        "aria-describedby": message ? messageId : undefined,
        "aria-invalid": error ? true : undefined,
        required,
      })}

      {error ? (
        <p
          id={messageId}
          className="flex items-center gap-1 text-caption font-normal text-danger-text"
        >
          <CircleAlert className="size-3.5 shrink-0 stroke-2" aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className="text-caption font-normal text-fg-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
