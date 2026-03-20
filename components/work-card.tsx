import Link from "next/link";

import { cn } from "@/lib/cn";

type WorkCardProps = {
  category: string;
  title: string;
  impact?: string;
  summary: string;
  href: string;
  external?: boolean;
};

export function WorkCard({ category, title, impact, summary, href, external }: WorkCardProps) {
  const content = (
    <article className="card group flex h-full flex-col rounded-[30px] p-6 transition duration-200 hover:-translate-y-[2px] hover:border-[color:var(--border-strong)] hover:shadow-[var(--shadow-soft)] sm:p-7">
      <div className="mb-7 flex items-center justify-between gap-4">
        <span className="inline-flex rounded-full border border-[color:var(--border)] bg-[color:var(--accent-soft)] px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[color:var(--accent)]">
          {category}
        </span>
        <span className="text-lg text-[color:var(--muted)] transition duration-200 group-hover:text-[color:var(--foreground)]">
          {external ? "↗" : "→"}
        </span>
      </div>
      <div className="space-y-3">
        <h3 className="headline max-w-[14ch] text-[clamp(1.9rem,3vw,2.45rem)] leading-[1] tracking-[-0.04em]">
          {title}
        </h3>
        {impact ? (
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.15em] text-[color:var(--foreground)]">
            {impact}
          </p>
        ) : null}
        <p className="max-w-[34ch] text-[0.95rem] leading-7 text-[color:var(--muted)]">{summary}</p>
      </div>
      <div className="mt-auto pt-7 text-[0.7rem] font-medium uppercase tracking-[0.15em] text-[color:var(--muted)] transition group-hover:text-[color:var(--foreground)]">
        {external ? "Open project" : "Read case study"}
      </div>
    </article>
  );

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn("block h-full")}
    >
      {content}
    </Link>
  );
}
