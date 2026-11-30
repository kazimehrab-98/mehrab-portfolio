import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js, TypeScript & Tailwind CSS.
        </p>
        <ul className="flex gap-4">
          <li>
            <a className="hover:text-fg" href={site.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="hover:text-fg" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="hover:text-fg" href={site.links.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </li>
          <li>
            <a className="hover:text-fg" href={`mailto:${site.links.email}`}>
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
