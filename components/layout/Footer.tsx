import Link from "next/link";

import { Container } from "@/components/shared/Container";
import { TechIcon } from "@/components/shared/TechIcon";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {year} {profile.name}
        </p>

        {socials.length > 0 ? (
          <ul className="flex items-center gap-4">
            {socials.map((social) => (
              <li key={social.url}>
                <Link
                  href={social.url}
                  target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  className="text-muted transition-colors hover:text-foreground motion-reduce:transition-none"
                >
                  <TechIcon name={social.icon} className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </footer>
  );
}
