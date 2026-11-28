"use client";

import { useMemo, useRef, useState } from "react";
import type { ContributionDay } from "@/lib/github";

function level(count: number, max: number) {
  if (count === 0) return 0;
  const r = count / Math.max(max, 1);
  if (r > 0.75) return 4;
  if (r > 0.5) return 3;
  if (r > 0.25) return 2;
  return 1;
}

function fmt(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
}

/**
 * 90-day heatmap laid out like GitHub's: columns = weeks, rows = weekdays (Sun..Sat).
 * Cells are buttons so keyboard users get the same detail readout as hover.
 */
export function Heatmap({ days }: { days: ContributionDay[] }) {
  const [active, setActive] = useState<ContributionDay | null>(null);
  const [focusIdx, setFocusIdx] = useState(days.length - 1);
  const gridRef = useRef<HTMLDivElement>(null);
  const max = useMemo(() => Math.max(...days.map((d) => d.count), 0), [days]);

  // Roving tabindex: one tab stop; arrows move by day (up/down) or week (left/right).
  function onKeyDown(e: React.KeyboardEvent) {
    const step = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }[e.key];
    let next = step === undefined ? undefined : focusIdx + step;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = days.length - 1;
    if (next === undefined) return;
    e.preventDefault();
    next = Math.min(days.length - 1, Math.max(0, next));
    setFocusIdx(next);
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${days[next].date}"]`)?.focus();
  }

  const weeks = useMemo(() => {
    const out: (ContributionDay | null)[][] = [];
    const pad = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const cells: (ContributionDay | null)[] = [...Array(pad).fill(null), ...days];
    for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
    return out;
  }, [days]);

  const months = useMemo(
    () =>
      weeks.map((w, i) => {
        const first = w.find(Boolean);
        if (!first) return "";
        const m = new Date(`${first.date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
        const prev = i > 0 ? weeks[i - 1].find(Boolean) : null;
        const pm = prev ? new Date(`${prev.date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }) : "";
        return m !== pm ? m : "";
      }),
    [weeks],
  );

  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div className="inline-block">
          <div className="mb-1 flex gap-[3px] pl-8 text-[10px] text-muted" aria-hidden>
            {months.map((m, i) => (
              <span key={i} className="w-3 overflow-visible whitespace-nowrap sm:w-3.5">
                {m}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]">
            <div className="flex w-7 flex-col gap-[3px] text-[10px] text-muted" aria-hidden>
              {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
                <span key={i} className="h-3 leading-3 sm:h-3.5 sm:leading-[14px]">
                  {d}
                </span>
              ))}
            </div>
            <div
              ref={gridRef}
              role="group"
              aria-label="Contributions over the last 90 days. Use arrow keys to move between days."
              onKeyDown={onKeyDown}
              className="flex gap-[3px]"
            >
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((d, di) =>
                    d ? (
                      <button
                        key={d.date}
                        type="button"
                        data-date={d.date}
                        tabIndex={d.date === days[focusIdx].date ? 0 : -1}
                        aria-label={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${fmt(d.date)}`}
                        onMouseEnter={() => setActive(d)}
                        onFocus={() => {
                          setActive(d);
                          setFocusIdx(days.findIndex((x) => x.date === d.date));
                        }}
                        onMouseLeave={() => setActive(null)}
                        onBlur={() => setActive(null)}
                        className="size-3 rounded-[3px] outline-offset-1 sm:size-3.5"
                        style={{ background: `var(--heat-${level(d.count, max)})` }}
                      />
                    ) : (
                      <span key={`pad-${di}`} className="size-3 sm:size-3.5" aria-hidden />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
        <p aria-live="polite" className="min-h-4">
          {active ? (
            <>
              <strong className="text-fg">{active.count}</strong> contribution{active.count === 1 ? "" : "s"} on {fmt(active.date)}
            </>
          ) : (
            "Hover or focus a day for details"
          )}
        </p>
        <div className="flex items-center gap-1" aria-hidden>
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="size-3 rounded-[3px]" style={{ background: `var(--heat-${l})` }} />
          ))}
          More
        </div>
      </div>
    </div>
  );
}
