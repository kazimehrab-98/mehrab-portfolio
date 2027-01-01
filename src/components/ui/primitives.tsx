import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Card({ children, className, as: Tag = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "article" | "li" }) {
  return <Tag className={cn("rounded-xl border border-border bg-surface p-5 transition-[border-color,box-shadow,transform] duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 motion-safe:hover:-translate-y-1 sm:p-6", className)}>{children}</Tag>;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:py-24", className)}>
      <header className="mb-8 max-w-2xl md:mb-10">
        {eyebrow && <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent"><span aria-hidden="true" className="h-px w-6 bg-accent" />{eyebrow}</p>}
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {description && <p className="mt-3 font-text text-muted">{description}</p>}
      </header>
      {children}
    </section>
  );
}

export function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2 p-4">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-2xl">{value}</dd>
    </div>
  );
}
