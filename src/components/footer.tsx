import { site } from "@/content/site";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";

export function Footer() {
  return (
    <MeadowRiseFooter
      fontFamily="var(--font-sans)"
      serifFamily="var(--font-sans)"
      name={site.name}
      brandHref="#main"
      heading="Build something *meaningful*\ntogether."
      subheading="Have an idea or a role in mind? I’d love to hear from you."
      cta={{ label: "Let’s talk", href: "#contact" }}
      tagline={site.role}
      newsletter={false}
      columns={[
        {
          title: "Explore",
          links: [
            { label: "Home", href: "#main" },
            { label: "Projects", href: "#projects" },
            { label: "Tech stack", href: "#stack" },
            { label: "GitHub activity", href: "#activity" },
          ],
        },
        {
          title: "Connect",
          links: [
            { label: "Contact", href: "#contact" },
            { label: "Email", href: `mailto:${site.links.email}` },
            { label: "Resume", href: site.links.resume },
          ],
        },
      ]}
      socials={[
        { icon: "linkedin", href: site.links.linkedin },
        { icon: "github", href: site.links.github },
        { icon: "facebook", href: site.links.facebook },
        { icon: "instagram", href: site.links.instagram },
      ]}
      legal={[]}
      copyright={`© ${new Date().getFullYear()} ${site.name}. All rights reserved.`}
      preset="meadow"
      mist={0.35}
      botanicals={false}
    />
  );
}
