"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { contactReasons, contactSchema, type ContactInput } from "@/lib/validations";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inputCls =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm placeholder:text-muted/70 focus-visible:border-accent aria-[invalid=true]:border-red-500";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", company: "", reason: "role", message: "", website: "" },
  });

  async function onSubmit(values: ContactInput) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Something went wrong");
      toast.success("Message sent", { description: "Thanks — I'll reply within one business day." });
      reset();
    } catch (err) {
      toast.error("Couldn't send your message", { description: err instanceof Error ? err.message : undefined });
    }
  }

  const a11y = (name: keyof ContactInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <input id="name" autoComplete="name" className={inputCls} {...a11y("name")} {...register("name")} />
        </Field>
        <Field id="email" label="Work email" error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className={inputCls} {...a11y("email")} {...register("email")} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="company" label="Company (optional)" error={errors.company?.message}>
          <input id="company" autoComplete="organization" className={inputCls} {...register("company")} />
        </Field>
        <Field id="reason" label="Reaching out about" error={errors.reason?.message}>
          <select id="reason" className={inputCls} {...register("reason")}>
            {contactReasons.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea id="message" rows={5} className={cn(inputCls, "resize-y")} {...a11y("message")} {...register("message")} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <button type="submit" disabled={isSubmitting} className={buttonClass("primary", "w-full sm:w-auto")}>
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
