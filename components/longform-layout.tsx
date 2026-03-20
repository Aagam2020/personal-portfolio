import Link from "next/link";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/motion";
import type { LongformProject } from "@/lib/content";

export function LongformLayout({
  project,
  children
}: {
  project: LongformProject;
  children: ReactNode;
}) {
  return (
    <div className="section">
      <div className="prose-shell reading-frame">
        <FadeIn>
          <Link
            href="/#work"
            className="mb-10 inline-flex text-sm tracking-[0.02em] text-[color:var(--muted)] transition hover:text-[color:var(--accent)]"
          >
            ← Back to work
          </Link>
          <div className="mb-10 space-y-7">
            <span className="eyebrow">{project.category}</span>
            <div className="space-y-5">
              <h1 className="headline balanced max-w-[11ch] text-[clamp(3.2rem,8vw,5.8rem)] leading-[0.94]">
                {project.title}
              </h1>
              <p className="max-w-2xl text-[1.08rem] leading-8 text-[color:var(--muted)] sm:text-[1.15rem]">
                {project.subtitle}
              </p>
            </div>
            <div className="longform-meta-card grid gap-3 rounded-[30px] border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.meta.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[20px] border border-[color:var(--border)] bg-[color:var(--surface-strong)] px-4 py-4"
                >
                  <p className="mb-2 text-[0.68rem] uppercase tracking-[0.16em] text-[color:var(--muted)]">
                    {item.label}
                  </p>
                  <p className="text-sm leading-6 text-[color:var(--foreground)]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.05}>
          <article className="longform longform-panel">{children}</article>
        </FadeIn>
        {project.next ? (
          <FadeIn delay={0.1}>
            <div className="card mt-20 rounded-[30px] p-6 sm:p-7">
              <p className="mb-3 text-[0.68rem] uppercase tracking-[0.16em] text-[color:var(--muted)]">
                {project.next.label}
              </p>
              <Link
                href={project.next.href}
                className="headline text-[clamp(2rem,4vw,2.8rem)] leading-[1.02] transition hover:text-[color:var(--accent)]"
              >
                {project.next.title}
              </Link>
            </div>
          </FadeIn>
        ) : null}
      </div>
    </div>
  );
}
