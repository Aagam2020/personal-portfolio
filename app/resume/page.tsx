import Link from "next/link";

import { FadeIn } from "@/components/motion";

const experience = [
  {
    title: "Product Manager",
    company: "Phenom",
    summary:
      "Focused on activation, workflow automation, onboarding systems, and product capabilities that reduce operational bottlenecks."
  },
  {
    title: "Core strengths",
    company: "Product strategy",
    summary:
      "Roadmapping, cross-functional alignment, workflow design, adoption strategy, systems thinking, and execution in complex environments."
  }
];

export const metadata = {
  title: "Resume | Aagam Shah",
  description: "Resume snapshot for Aagam Shah."
};

export default function ResumePage() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn className="mx-auto max-w-4xl rounded-[36px] border border-[color:var(--border)] bg-[color:var(--surface)] p-7 shadow-[var(--shadow)] sm:p-10">
          <span className="eyebrow">Resume</span>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h1 className="headline text-[clamp(3rem,6vw,5rem)] leading-none">Aagam Shah</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
                Product Manager building systems that scale. I work across workflow design,
                automation, onboarding, and execution-heavy product problems.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="https://www.linkedin.com/in/aagamshah2020/" className="button-secondary">
                  LinkedIn
                </Link>
                <Link href="https://github.com/Aagam2020" className="button-secondary">
                  GitHub
                </Link>
                <Link
                  href="https://aagam.substack.com/?utm_source=global-search"
                  className="button-secondary"
                >
                  Substack
                </Link>
                <Link
                  href="https://drive.google.com/file/d/1hHPx9E-59N3T7yNBLzSm9AocWNLbFZNa/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="button-secondary"
                >
                  Resume PDF
                </Link>
                <Link href="mailto:aagamapply@gmail.com" className="button-primary">
                  Email
                </Link>
              </div>
            </div>
            <div className="rounded-[28px] border border-[color:var(--border)] bg-[color:var(--background)] p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
                Snapshot
              </p>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[color:var(--muted)]">
                <p>
                  Built products across onboarding, automation, internal tooling, and customer
                  activation.
                </p>
                <p>
                  Best in ambiguous spaces where adoption, workflow clarity, and operational design
                  matter as much as feature delivery.
                </p>
                <p className="text-[color:var(--foreground)]">
                  A formal resume is available as a Google Drive PDF via the Resume PDF link above.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-5">
            {experience.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-[color:var(--border)] bg-[color:var(--background)] p-6"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="headline text-3xl">{item.title}</h2>
                  <span className="text-sm uppercase tracking-[0.14em] text-[color:var(--muted)]">
                    {item.company}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-base leading-7 text-[color:var(--muted)]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
