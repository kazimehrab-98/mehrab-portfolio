"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { site } from "@/content/site";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Loaded only when the visitor asks for it — keeps Cal.com's script off the critical path.
const Cal = dynamic(() => import("@calcom/embed-react"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-muted">Loading calendar…</div>,
});

export function CalBooking() {
  const events = site.cal.events;
  const [selected, setSelected] = useState<string>(events[0].slug);
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div role="radiogroup" aria-label="Meeting type" className="grid gap-3 sm:grid-cols-2">
        {events.map((e) => {
          const checked = selected === e.slug;
          return (
            <button
              key={e.slug}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => setSelected(e.slug)}
              className={cn(
                "rounded-lg border p-4 text-left transition-colors",
                checked ? "border-accent bg-accent-soft/40" : "border-border bg-surface hover:bg-surface-2",
              )}
            >
              <span className="block font-medium">{e.label}</span>
              <span className="mt-1 block text-xs text-muted">{e.duration} minutes · video call</span>
            </button>
          );
        })}
      </div>

      {open ? (
        <div className="mt-4 h-[min(620px,75dvh)] min-h-[480px] overflow-hidden rounded-lg border border-border bg-surface md:h-[620px]">
          <Cal
            key={selected}
            calLink={`${site.cal.username}/${selected}`}
            style={{ width: "100%", height: "100%", overflow: "auto" }}
            config={{ layout: "month_view" }}
          />
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => setOpen(true)} className={buttonClass("primary")}>
            Show available times
          </button>
          <a
            href={`https://cal.com/${site.cal.username}/${selected}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("secondary")}
          >
            Open in Cal.com<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </div>
  );
}
