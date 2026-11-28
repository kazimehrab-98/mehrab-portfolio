import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold">This route doesn&apos;t exist</h1>
      <p className="mt-3 text-muted">The page may have moved. The case studies are a good place to start.</p>
      <LinkButton href="/#projects" className="mt-8">
        View case studies
      </LinkButton>
    </section>
  );
}
