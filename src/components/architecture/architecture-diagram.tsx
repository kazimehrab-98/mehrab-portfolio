"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type NodeInfo = { label: string; description: string };

/** Mermaid node ids look like "flowchart-api-3" (optionally prefixed by the render id). */
function nodeKey(el: Element) {
  return el.id.match(/flowchart-(.+?)-\d+$/)?.[1];
}

export function ArchitectureDiagram({ diagram, nodes }: { diagram: string; nodes: Record<string, NodeInfo> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const keys = Object.keys(nodes);
  const [active, setActive] = useState<string>(keys[0]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [dark, setDark] = useState(false);
  // Narrow containers (phones) get a top-to-bottom layout so labels stay readable instead of shrinking.
  const [compact, setCompact] = useState<boolean | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setCompact(entry.contentRect.width < 560));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setDark(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Render with Mermaid (lazy-loaded — it's large and only needed here).
  useEffect(() => {
    if (compact === null) return; // wait for the first measurement to avoid a double render
    let cancelled = false;
    const source = compact ? diagram.replace(/^(\s*(?:flowchart|graph))\s+(LR|RL)\b/, "$1 TD") : diagram;
    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: dark ? "dark" : "neutral",
          fontFamily: "var(--font-inter), ui-sans-serif, system-ui",
          flowchart: { curve: "basis", padding: 16 },
        });
        const { svg } = await mermaid.render(`arch-${renderId}-${dark ? "d" : "l"}${compact ? "c" : "w"}`, source);
        if (cancelled || !containerRef.current) return;
        containerRef.current.innerHTML = svg;
        const svgEl = containerRef.current.querySelector("svg");
        svgEl?.setAttribute("role", "img");
        svgEl?.setAttribute("aria-label", "System architecture diagram. Use the component list to inspect each part.");
        setStatus("ready");
      } catch (err) {
        console.error("[architecture] mermaid render failed", err);
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [diagram, dark, compact, renderId]);

  // Wire SVG nodes to the inspector: click to select, highlight the active node.
  useEffect(() => {
    const root = containerRef.current;
    if (status !== "ready" || !root) return;
    const els = [...root.querySelectorAll<SVGGElement>("g.node")];
    const handlers = els.map((el) => {
      const key = nodeKey(el);
      el.classList.toggle("is-active", key === active);
      const onClick = () => key && nodes[key] && setActive(key);
      el.addEventListener("click", onClick);
      return () => el.removeEventListener("click", onClick);
    });
    return () => handlers.forEach((off) => off());
  }, [status, active, nodes]);

  const info = nodes[active];

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
      <div className="min-w-0 rounded-xl border border-border bg-surface p-3 sm:p-4">
        <div ref={containerRef} className="arch-diagram flex min-h-64 items-center justify-center overflow-x-auto" />
        {status === "loading" && <p className="text-center text-sm text-muted">Rendering diagram…</p>}
        {status === "error" && (
          <pre className="overflow-x-auto rounded-lg bg-surface-2 p-4 font-mono text-xs text-muted">{diagram}</pre>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <h3 id="components-heading" className="mb-2 text-sm font-semibold">
            Components
          </h3>
          <ul aria-labelledby="components-heading" className="flex flex-wrap gap-2 lg:flex-col">
            {keys.map((k) => (
              <li key={k}>
                <button
                  type="button"
                  aria-pressed={active === k}
                  onClick={() => setActive(k)}
                  className={cn(
                    "w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                    active === k ? "border-accent bg-accent-soft/40 font-medium" : "border-border bg-surface hover:bg-surface-2",
                  )}
                >
                  {nodes[k].label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        {info && (
          <div aria-live="polite" className="rounded-xl border border-border bg-surface-2 p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Inspecting</p>
            <p className="mt-1 font-semibold">{info.label}</p>
            <p className="mt-2 text-sm text-muted">{info.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
