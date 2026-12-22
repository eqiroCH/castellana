import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Form primitives: visible labels, framed controls (.field), errors wired via aria-invalid and aria-describedby. */

export function describedBy(id: string, { hint, error }: { hint?: ReactNode; error?: string }) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

type FieldProps = { id: string; label: ReactNode; optional?: boolean; hint?: ReactNode; error?: string; children: ReactNode };

export function Field({ id, label, optional, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-4 font-[560]">
        {label}
        {optional && <span className="text-small font-[420] text-muted">optional</span>}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-small text-muted">
          {hint}
        </p>
      )}
      <FieldError id={id} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-2 flex items-baseline gap-2.5 text-small font-[560] text-brand-hover">
      <span aria-hidden="true" className="size-2 shrink-0 bg-brand" />
      {error}
    </p>
  );
}

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "className"> & { invalid?: boolean };

export function TextInput({ invalid, ...props }: InputProps) {
  return <input aria-invalid={invalid || undefined} className="field" {...props} />;
}

type TextareaProps = Omit<ComponentPropsWithoutRef<"textarea">, "className"> & { invalid?: boolean };

export function TextArea({ invalid, ...props }: TextareaProps) {
  return <textarea aria-invalid={invalid || undefined} className="field min-h-40 resize-y" {...props} />;
}

type ChoiceProps = Omit<ComponentPropsWithoutRef<"input">, "className" | "type"> & { type: "radio" | "checkbox"; children: ReactNode; className?: string };

/** Radio or checkbox: a square frame that fills with the red square of the logo. */
export function Choice({ type, children, className, ...props }: ChoiceProps) {
  return (
    <label className={cn("flex min-h-11 cursor-pointer items-start gap-3.5 py-2", className)}>
      <input type={type} className="check mt-px" {...props} />
      <span>{children}</span>
    </label>
  );
}
