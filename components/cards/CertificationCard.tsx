import Link from "next/link";
import { Award, ArrowUpRight } from "lucide-react";

import type { Certification } from "@/types/certification";

interface CertificationCardProps {
  certification: Certification;
}

export function CertificationCard({ certification }: CertificationCardProps) {
  const content = (
    <div className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-border-strong motion-reduce:transition-none">
      <Award className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-1">
        <p className="text-sm font-medium text-foreground">
          {certification.name}
        </p>
        <p className="text-xs text-muted">
          {certification.issuer} · {certification.date}
        </p>
      </div>
      {certification.credentialUrl ? (
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
      ) : null}
    </div>
  );

  if (!certification.credentialUrl) {
    return content;
  }

  return (
    <Link
      href={certification.credentialUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View credential: ${certification.name}`}
    >
      {content}
    </Link>
  );
}
