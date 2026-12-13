import { site } from "@/content/site";
import { Card, Section } from "@/components/ui/primitives";
import { CopyButton } from "@/components/ui/copy-button";
import { CalBooking } from "./cal-booking";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk about the role"
      description="Book a slot directly, send a message, or grab my details — whichever is fastest for you."
    >
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <h3 className="font-semibold">Schedule a call</h3>
          <p className="mb-5 mt-1 text-sm text-muted">Pick a format and book a time — no email back-and-forth.</p>
          <CalBooking />
        </Card>

        <div className="flex flex-col gap-5 lg:col-span-2">
          <Card>
            <h3 className="mb-4 font-semibold">Quick copy</h3>
            <div className="grid gap-2 md:grid-cols-3 lg:grid-cols-1">
              <CopyButton label="Email" value={site.links.email} />
              <CopyButton label="GitHub" value={site.links.github} />
              <CopyButton label="LinkedIn" value={site.links.linkedin} />
              <CopyButton label="Facebook" value={site.links.facebook} />
              <CopyButton label="Instagram" value={site.links.instagram} />
            </div>
            <a
              href={site.links.resume}
              download
              className="mt-4 inline-flex text-sm font-medium text-accent underline-offset-2 hover:underline"
            >
              Download resume (PDF)
            </a>
          </Card>
        </div>

        <Card className="lg:col-span-5">
          <h3 className="font-semibold">Send a message</h3>
          <p className="mb-5 mt-1 text-sm text-muted">Goes straight to my inbox.</p>
          <ContactForm />
        </Card>
      </div>
    </Section>
  );
}
