"use client";

import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`, { description: value });
    } catch {
      toast.error("Couldn't access the clipboard", { description: value });
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-left transition-colors hover:bg-surface-2",
        className,
      )}
    >
      <span className="min-w-0">
        <span className="block text-xs text-muted">{label}</span>
        <span className="block truncate font-mono text-sm">{value.replace(/^https?:\/\//, "")}</span>
      </span>
      <span className="shrink-0 text-xs font-medium text-accent">
        Copy<span className="sr-only"> {label}</span>
      </span>
    </button>
  );
}
